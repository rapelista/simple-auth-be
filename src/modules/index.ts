import openapi from "@elysiajs/openapi";
import Elysia from "elysia";
import { authRoutes } from "./auth";

export const apiRoutes = new Elysia({
  prefix: "/api",
})
  .use(
    openapi({
      documentation: {
        components: {
          securitySchemes: {
            BearerAuth: {
              type: "http",
              scheme: "bearer",
              bearerFormat: "JWT", // Optional, provides more context
            },
            BasicAuth: {
              type: "http",
              scheme: "basic",
            },
          },
        },
      },
    })
  )
  .group("/v1", (app) => {
    return app.use(authRoutes);
  });
