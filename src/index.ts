import cors from "@elysiajs/cors";
import { Elysia } from "elysia";
import { errorMiddleware } from "./common/middlewares/error";
import { apiRoutes } from "./modules";

const app = new Elysia()
  .use(cors())
  .use(errorMiddleware)
  .use(apiRoutes)
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
