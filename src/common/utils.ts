import { t, TSchema } from "elysia";

export function buildResponseSchema<T extends TSchema>(schema: T) {
  return {
    200: t.Object({
      data: schema,
    }),
  };
}
