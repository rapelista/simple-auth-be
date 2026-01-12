import { t } from "elysia";
import { UserModel } from "../user/model";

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

export const LoginResponseModel = t.Object({
  accessToken: t.String(),
  refreshToken: t.String(),
});

export const MeResponseModel = t.Omit(UserModel, ["password"]);

export const RefreshTokenBodyModel = t.Pick(LoginResponseModel, [
  "refreshToken",
]);

export type LoginBody = typeof LoginBodyModel.static;

export type LoginResponse = typeof LoginResponseModel.static;

export type MeResponse = typeof MeResponseModel.static;

export type RefreshTokenBody = typeof RefreshTokenBodyModel.static;
