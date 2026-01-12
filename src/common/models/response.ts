import { t } from "elysia";

export const SuccessResponseModel = t.Object({
  data: t.Any(),
});

export type SuccessResponse = typeof SuccessResponseModel.static;
