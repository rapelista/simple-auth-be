import { NotFoundError, status } from "elysia";
import { errors, jwtVerify, SignJWT } from "jose";
import { Claims } from "../../common/middlewares/authentication";
import { User } from "../user/model";
import { LoginBody, RefreshTokenBody } from "./model";

const CREDENTIALS = [
  {
    id: 1,
    name: "Akmal",
    email: "akmal@gamatecha.com",
    password: "User@123",
  },
];

export abstract class AuthService {
  static async generateTokens(user: User) {
    const secret = new TextEncoder().encode(
      Bun.env.JWT_SECRET || "your-secret-key"
    );

    const accessToken = await new SignJWT({
      id: user.id,
      sub: user.email,
      name: user.name,
    })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("15s")
      .sign(secret);

    const refreshToken = await new SignJWT({
      id: user.id,
      sub: user.email,
      name: user.name,
    })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("1m")
      .sign(secret);

    return {
      accessToken,
      refreshToken,
    };
  }

  static async login(body: LoginBody) {
    const user = CREDENTIALS.find(
      (cred) => cred.email === body.email && cred.password === body.password
    );

    if (!user) {
      throw status(401, "Invalid email or password.");
    }

    return this.generateTokens(user);
  }

  static async refreshToken(body: RefreshTokenBody) {
    const secret = new TextEncoder().encode(
      process.env.JWT_SECRET || "your-secret-key"
    );

    try {
      const { payload } = await jwtVerify(body.refreshToken, secret);

      const user = CREDENTIALS.find((cred) => cred.id === payload.id);

      if (!user) {
        throw new NotFoundError("User not found.");
      }

      return this.generateTokens(user);
    } catch (error) {
      if (error instanceof errors.JWTExpired) {
        throw status(401, "Refresh token has expired.");
      }

      throw status(401, "Invalid refresh token.");
    }
  }

  static async me(claims: Claims) {
    const { id } = claims;
    const user = CREDENTIALS.find((cred) => cred.id === id);

    if (!user) {
      throw new NotFoundError("User not found.");
    }

    return user;
  }
}
