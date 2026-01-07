import { CustomError } from "../utils/custom-error.ts";
import { Result, err, ok } from "neverthrow";
import { randomBoolean } from "../utils/utils.ts";

export type FunctionAErrorMetadata =
  | { readonly type: "CONNECTION_ERROR" }
  | {
      readonly type: "HTTP_ERROR";
      response: { statusCode: number; body: object };
    };

export class FunctionAError extends CustomError<
  "FunctionAError",
  FunctionAErrorMetadata
> {
  constructor(metadata: FunctionAErrorMetadata) {
    super({ name: "FunctionAError", metadata, cause: undefined });
  }
}

export function functionA(): Result<string, FunctionAError> {
  const isOk = randomBoolean();
  if (isOk) {
    return ok("A");
  }

  const isConnectionError = randomBoolean();
  const errorMetadata: FunctionAErrorMetadata = isConnectionError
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
  return err(new FunctionAError(errorMetadata));
}
