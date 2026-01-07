import { CustomError } from "../utils/custom-error.ts";
import { Result, err, ok } from "neverthrow";
import { randomBoolean } from "../utils/utils.ts";
import { functionA, type FunctionAError } from "./function-a.ts";
import assert from "node:assert";

export type FunctionBErrorMetadata =
  | { type: "CONNECTION_ERROR" }
  | { type: "TIMEOUT" };

export class FunctionBError extends CustomError<
  "FunctionBError",
  FunctionBErrorMetadata,
  FunctionAError | undefined
> {
  constructor(
    metadata: FunctionBErrorMetadata,
    extras?: { cause: FunctionAError }
  ) {
    super({ name: "FunctionBError", metadata, cause: extras?.cause });
  }
}

export function functionB(): Result<string, FunctionBError> {
  // Some logic here

  const functionAResult = functionA();
  if (functionAResult.isErr()) {
    // Here, if we know based on the logic we wrote before calling functionA(), that if an error occured it can only be a CONNECTION_ERROR,
    // We use an assert here to help the type system & prevent the execution of the rest of the code if the error is not what we expect.
    // I think it is a good practice to create a custom assertion function that throws a specific error (such as an InternalServerError) and handles logging or reporting of unexpected situations.
    const expectedErrorType = "CONNECTION_ERROR";
    assert(
      functionAResult.error.metadata.type === expectedErrorType,
      `Expected a "${expectedErrorType}", got "${functionAResult.error.metadata.type}"`
    );
    return err(
      new FunctionBError(
        { type: functionAResult.error.metadata.type },
        { cause: functionAResult.error }
      )
    );
  }

  const isOk = randomBoolean();
  if (isOk) {
    return ok("B");
  }

  const isConnectionError = randomBoolean();

  return err(
    new FunctionBError({
      type: isConnectionError ? "CONNECTION_ERROR" : "TIMEOUT",
    })
  );
}
