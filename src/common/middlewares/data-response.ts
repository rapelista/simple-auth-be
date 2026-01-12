import Elysia from "elysia";

export const dataResponse = (app: Elysia) => {
  return app.onAfterHandle(async (context) => {
    return {
      data: context.responseValue,
    };
  });
};
