import Elysia, { t, TSchema } from "elysia";

export const response = (app: Elysia) => {
  return app
    .macro("response", (response: TSchema) => {
      if (!response) {
        return;
      }

      return {
        response: t.Object({
          data: response,
        }),
      };
    })
    .onAfterHandle(async (context) => {
      const response = context.responseValue;

      return {
        data: response,
      };
    })
    .as("global");
};
