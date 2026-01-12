import jwt from "@elysiajs/jwt";
import Elysia from "elysia";
import { User } from "../../modules/user/model";

type Token = Omit<User, "password"> & {
  iat: number;
};

export const auth = (app: Elysia) => {
  return app
    .use(
      jwt({
        name: "jwt",
        secret: Bun.env.JWT_SECRET || "your-secret-key",
      })
    )
    .derive(async ({ status, jwt, headers: { authorization } }) => {
      const token = authorization?.replace("Bearer ", "");
      const parsed = await jwt.verify(token);

      if (parsed === false) {
        throw status(401, "You are not authorized or token is expired.");
      }

      return {
        user: parsed as Token,
      };
    });
};
