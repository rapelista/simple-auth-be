import Elysia, {
  ElysiaCustomStatusResponse,
  InvertedStatusMap,
  NotFoundError,
  StatusMap,
  ValidationError,
} from "elysia";
import { Error } from "../models/error";

export const isJsonString = (str: string) => {
  try {
    JSON.parse(str);
  } catch (e) {
    return false;
  }
  return true;
};

export const errorMiddleware = (app: Elysia) => {
  return app.onError(async ({ status, error, code, set }) => {
    const type = Number(status) >= 500 ? "server_error" : "client_error";
    const errors: Array<Error> = [];

    if (error instanceof ValidationError) {
      error.all.forEach((error) => {
        if ("path" in error) {
          errors.push({
            attr: error.path,
            detail: error.schema.error?.toString() || error.summary,
            code: "validation_error",
          });
        }
      });
    }

    if (error instanceof NotFoundError) {
      errors.push({
        attr: null,
        detail:
          error.message === "NOT_FOUND" ? "Resource not found." : error.message,
        code: error.code.toLowerCase(),
      });
    }

    if (error instanceof ElysiaCustomStatusResponse) {
      set.status = code as keyof StatusMap;

      errors.push({
        attr: null,
        detail: error.response,
        code: InvertedStatusMap[code as keyof typeof InvertedStatusMap],
      });
    }

    return {
      errors,
      timestamp: new Date(),
      type,
    };
  });
};
