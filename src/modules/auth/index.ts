import Elysia from "elysia";
import { LoginBodyModel } from "./model";

export const authRoutes = new Elysia({
  prefix: "/auth",
}).post("/login", ({ body }) => {}, {
  body: LoginBodyModel,
});
