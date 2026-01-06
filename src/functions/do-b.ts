import { CustomError } from "../utils/custom-error.ts";
import { Result, err, ok } from "neverthrow";
import { randomBoolean } from "../utils/utils.ts";
import { doA, type DoAError } from "./do-a.ts";
import assert from "node:assert";

export type DoBErrorMetadata =
  | { type: "CONNECTION_ERROR" }
  | { type: "TIMEOUT" };

export class DoBError extends CustomError<
  "DoBError",
  DoBErrorMetadata,
  DoAError | undefined
> {
  constructor(metadata: DoBErrorMetadata, extras?: { cause: DoAError }) {
    super({ name: "DoBError", metadata, cause: extras?.cause });
  }
}

export function doB(): Result<string, DoBError> {
  // Some logic here

  const doAResult = doA();
  if (doAResult.isErr()) {
    // Here, if we know based on the logic we wrote before calling doA(), that if an error occured it can only be a CONNECTION_ERROR,
    // We use an assert here to help the type system & prevent the execution of the rest of the code if the error is not what we expect.
    // I think it is a good practice to create a custom assertion function that throws a specific error (such as an InternalServerError) and handles logging or reporting of unexpected situations.
    const expectedErrorType = "CONNECTION_ERROR";
    assert(
      doAResult.error.metadata.type === expectedErrorType,
      `Expected a "${expectedErrorType}", got "${doAResult.error.metadata.type}"`
    );
    return err(
      new DoBError(
        { type: doAResult.error.metadata.type },
        { cause: doAResult.error }
      )
    );
  }

  const isOk = randomBoolean();
  if (isOk) {
    return ok("B");
  }

  const isConnectionError = randomBoolean();

  return err(
    new DoBError({
      type: isConnectionError ? "CONNECTION_ERROR" : "TIMEOUT",
    })
  );
}
