import Elysia from "elysia";
import { auth } from "../../common/middlewares/auth";
import { LoginBodyModel } from "./model";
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
    }
  )
  .use(auth)
  .get("/me", async ({ user }) => {
    return { user };
  });
