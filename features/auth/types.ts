export type { User, Role } from "@/types";

export type LoginFormData = {
  username: string;
  password: string;
};

export type RegisterFormData = {
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  password: string;
  confirmPassword: string;
};

export type ForgotPasswordFormData = {
  email: string;
};
