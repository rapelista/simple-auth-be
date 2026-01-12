import cors from "@elysiajs/cors";
import { Elysia } from "elysia";
import { error } from "./common/middlewares/error";
import { apiRoutes } from "./modules";

export default new Elysia().use(cors()).use(error).use(apiRoutes).listen(3000);
