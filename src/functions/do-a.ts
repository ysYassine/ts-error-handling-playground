import { CustomError } from "../utils/custom-error.ts";
import { Result, err, ok } from "neverthrow";
import { randomBoolean } from "../utils/utils.ts";

export type DoAErrorMetadata =
  | { readonly type: "CONNECTION_ERROR" }
  | {
      readonly type: "HTTP_ERROR";
      response: { statusCode: number; body: object };
    };

export class DoAError extends CustomError<"DoAError", DoAErrorMetadata> {
  constructor(metadata: DoAErrorMetadata) {
    super({ name: "DoAError", metadata, cause: undefined });
  }
}

export function doA(): Result<string, DoAError> {
  const isOk = randomBoolean();
  if (isOk) {
    return ok("A");
  }

  const isConnectionError = randomBoolean();
  const errorMetadata: DoAErrorMetadata = isConnectionError
    ? {
        type: "CONNECTION_ERROR",
      }
    : {
        type: "HTTP_ERROR",
        response: {
          statusCode: 500,
          body: { message: "Internal server error" },
        },
      };
  return err(new DoAError(errorMetadata));
}
