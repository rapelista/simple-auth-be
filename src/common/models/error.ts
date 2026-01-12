import { t } from "elysia";

export const ErrorModel = t.Object({
  detail: t.Nullable(t.String()),
  attr: t.Nullable(t.String()),
  code: t.Nullable(t.String()),
});

export type Error = typeof ErrorModel.static;
