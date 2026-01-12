import { t } from "elysia";

export const UserModel = t.Object({
  id: t.Number(),
  name: t.String(),
  email: t.String({ format: "email" }),
  password: t.String(),
});

export type User = typeof UserModel.static;
