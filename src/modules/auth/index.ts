import Elysia from "elysia";
import { authentication } from "../../common/middlewares/authentication";
import {
  LoginBodyModel,
  LoginResponseModel,
  MeResponseModel,
  RefreshTokenBodyModel,
} from "./model";
import { AuthService } from "./service";

export const authRoutes = new Elysia({
  prefix: "/auth",
})
  .post(
    "/login",
    async ({ body }) => {
      return AuthService.login(body);
    },
    {
      body: LoginBodyModel,
      response: LoginResponseModel,
      detail: {
        tags: ["Authentication"],
        description: "User login to obtain access and refresh tokens.",
        summary: "User Login",
      },
    }
  )
  .post(
    "/refresh-token",
    ({ body }) => {
      return AuthService.refreshToken(body);
    },
    {
      body: RefreshTokenBodyModel,
      response: LoginResponseModel,
      detail: {
        tags: ["Authentication"],
        description:
          "Refresh access and refresh tokens using the current token's claims.",
        summary: "Refresh Tokens",
      },
    }
  )
  .use(authentication)
  .get(
    "/me",
    ({ claims }) => {
      return AuthService.me(claims);
    },
    {
      response: MeResponseModel,
      detail: {
        tags: ["Authentication"],
        description: "Get the authenticated user's profile information.",
        summary: "Get User Profile",
      },
    }
  );
