import swagger from "@elysiajs/swagger";
import Elysia from "elysia";
import { authRoutes } from "./auth";

export const apiRoutes = new Elysia({
  prefix: "/api",
})
  .use(swagger())
  .group("/v1", (app) => {
    return app.use(authRoutes);
  });
