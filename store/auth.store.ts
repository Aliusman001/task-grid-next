import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User, Role } from "@/types";
import { DUMMY_JSON_AUTH_URL, AUTH_TOKEN_KEY, AUTH_USER_KEY, ADMIN_USERNAMES } from "@/constants";

// Local fallback users — used when DummyJSON API is unreachable
const LOCAL_USERS: Array<{ username: string; password: string; data: Omit<User, "role"> }> = [
  {
    username: "emilys",
    password: "emilyspass",
    data: {
      id: 1,
      username: "emilys",
      email: "emily.johnson@x.dummyjson.com",
      firstName: "Emily",
      lastName: "Johnson",
      image: "https://dummyjson.com/icon/emilys/128",
      token: "local-demo-token-emilys",
    },
  },
  {
    username: "admin",
    password: "admin123",
    data: {
      id: 99,
      username: "admin",
      email: "admin@taskgrid.com",
      firstName: "Admin",
      lastName: "User",
      image: "https://ui-avatars.com/api/?name=Admin+User&background=6366f1&color=fff&size=128",
      token: "local-demo-token-admin",
    },
  },
  {
    username: "jamesd",
    password: "jamesdpass",
    data: {
      id: 2,
      username: "jamesd",
      email: "james.d@x.dummyjson.com",
      firstName: "James",
      lastName: "Davis",
      image: "https://dummyjson.com/icon/jamesd/128",
      token: "local-demo-token-jamesd",
    },
  },
];

async function fetchWithTimeout(url: string, options: RequestInit, ms = 6000): Promise<Response> {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), ms);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(id);
  }
}

function tryLocalAuth(username: string, password: string): User | null {
  const match = LOCAL_USERS.find(
    (u) => u.username.toLowerCase() === username.toLowerCase() && u.password === password
  );
  if (!match) return null;
  const role: Role = ADMIN_USERNAMES.includes(match.username) ? "admin" : "user";
  return { ...match.data, role };
}

type AuthState = {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
};

type AuthActions = {
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  clearError: () => void;
};

export const useAuthStore = create<AuthState & AuthActions>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (username, password) => {
        set({ isLoading: true, error: null });
        try {
          // Try DummyJSON API first
          const res = await fetchWithTimeout(
            DUMMY_JSON_AUTH_URL,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              credentials: "include",
              body: JSON.stringify({ username, password, expiresInMins: 30 }),
            },
            6000
          );

          if (!res.ok) {
            const json = await res.json().catch(() => ({}));
            // Try local fallback before throwing
            const localUser = tryLocalAuth(username, password);
            if (localUser) {
              persist_user(localUser, set);
              return;
            }
            throw new Error(json.message || "Invalid credentials");
          }

          const data = await res.json();
          const role: Role = ADMIN_USERNAMES.includes(data.username) ? "admin" : "user";
          const user: User = {
            id: data.id,
            username: data.username,
            email: data.email,
            firstName: data.firstName,
            lastName: data.lastName,
            image: data.image,
            token: data.accessToken,
            role,
          };
          persist_user(user, set);
        } catch (err) {
          // Network error (connection reset, timeout, offline) → try local fallback
          const isNetworkErr =
            err instanceof TypeError ||
            (err instanceof Error && err.name === "AbortError");

          if (isNetworkErr) {
            const localUser = tryLocalAuth(username, password);
            if (localUser) {
              persist_user(localUser, set);
              return;
            }
            set({
              isLoading: false,
              error: "Cannot reach the auth server. Use demo credentials (emilys / emilyspass).",
            });
            return;
          }

          set({
            isLoading: false,
            error: err instanceof Error ? err.message : "Login failed",
          });
        }
      },

      logout: () => {
        if (typeof window !== "undefined") {
          localStorage.removeItem(AUTH_TOKEN_KEY);
          localStorage.removeItem(AUTH_USER_KEY);
        }
        set({ user: null, isAuthenticated: false, error: null });
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: "tg-auth",
      partialize: (s) => ({ user: s.user, isAuthenticated: s.isAuthenticated }),
    }
  )
);

function persist_user(
  user: User,
  set: (partial: Partial<AuthState>) => void
) {
  if (typeof window !== "undefined") {
    localStorage.setItem(AUTH_TOKEN_KEY, user.token);
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
  }
  set({ user, isAuthenticated: true, isLoading: false, error: null });
}
