"use client";

import type { User } from "../types";

export function useAuth(): { user: User | null; isLoading: boolean } {
  // TODO: implement with your auth provider / session store
  return { user: null, isLoading: false };
}
