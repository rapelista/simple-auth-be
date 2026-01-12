import jwt from "@elysiajs/jwt";
import Elysia from "elysia";
import { User } from "../../modules/user/model";

export type Claims = Omit<User, "password"> & {
  iat: number;
};

export const authentication = (app: Elysia) => {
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
        claims: parsed as Claims,
      };
    });
};
