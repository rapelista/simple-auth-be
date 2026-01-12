import { LoginBody } from "./model";

export abstract class AuthService {
  static async login(body: LoginBody) {}
}
