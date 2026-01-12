import openapi from "@elysiajs/openapi";
import Elysia from "elysia";
import { response } from "../common/middlewares/response";
import { authRoutes } from "./auth";

export const apiRoutes = new Elysia({
  prefix: "/api",
})
  .use(
    openapi({
      path: "/iqro",

      documentation: {
        components: {
          securitySchemes: {
            Bearer: {
              type: "http",
              scheme: "bearer",
              bearerFormat: "JWT",
            },
          },
        },

        security: [{ Bearer: [] }],
      },
    }).use(response)
  )
  .group("/v1", (app) => {
    return app.use(authRoutes);
  });
