import { SignJWT } from "jose";
import { LoginBody } from "./model";

const CREDENTIALS = [
  {
    id: 1,
    name: "Akmal",
    email: "akmal@gamatecha.com",
    password: "User@123",
  },
];

export abstract class AuthService {
  static async login(body: LoginBody) {
    const user = CREDENTIALS.find(
      (cred) => cred.email === body.email && cred.password === body.password
    );

    if (!user) {
      throw new Error("Invalid email or password.");
    }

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
      .setExpirationTime("20s")
      .sign(secret);

    return {
      accessToken,
      refreshToken,
    };
  }
}
