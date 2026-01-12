import Elysia, { NotFoundError, ValidationError } from "elysia";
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
  return app.onError(async (context) => {
    const status = Number(context.status);
    const type = status >= 500 ? "server_error" : "client_error";
    const errors: Array<Error> = [];

    if (context.error instanceof ValidationError) {
      context.error.all.forEach((error) => {
        if ("path" in error) {
          errors.push({
            attr: error.path,
            detail: error.schema.error?.toString() || error.summary,
            code: "validation_error",
          });
        }
      });
    }

    if (context.error instanceof NotFoundError) {
      errors.push({
        attr: null,
        detail:
          context.error.message === "NOT_FOUND"
            ? "Resource not found."
            : context.error.message,
        code: context.error.code.toLowerCase(),
      });
    }

    return {
      errors,
      timestamp: new Date(),
      type,
    };
  });
};
