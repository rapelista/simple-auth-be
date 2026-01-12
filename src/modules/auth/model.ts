import { t } from "elysia";

export const LoginBodyModel = t.Object({
  email: t.String({
    format: "email",
    error: "Please enter a valid email address.",
    examples: ["akmal@gamatecha.com"],
  }),
  password: t.String({
    minLength: 6,
    error: "Password must be at least 6 characters long.",
    examples: ["User@123"],
  }),
});

export type LoginBody = typeof LoginBodyModel.static;
