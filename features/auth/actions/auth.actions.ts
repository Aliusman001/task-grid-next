"use server";

import type { LoginFormData, RegisterFormData } from "../types";

export async function loginAction(_data: LoginFormData): Promise<void> {
  // Auth is handled client-side via useAuthStore.login() → DummyJSON API
  throw new Error("Use useAuthStore.login() on the client side");
}

export async function registerAction(_data: RegisterFormData): Promise<void> {
  // Registration is simulated client-side (no backend)
  throw new Error("Use client-side registration flow");
}
