export type CustomErrorConstructorProps<
  Name extends string,
  Metadata extends object | undefined,
  Cause extends Error | undefined
> = {
  name: Name;
  metadata: Metadata;
  cause: Cause;
};

export class CustomError<
  Name extends string = string,
  Metadata extends object | undefined = undefined,
  Cause extends Error | undefined = undefined
> extends Error {
  readonly name: Name;
  readonly metadata: Metadata;
  declare readonly cause: Cause;

  constructor({
    name,
    metadata,
    cause,
  }: CustomErrorConstructorProps<Name, Metadata, Cause>) {
    super();

    this.name = name;
    this.metadata = metadata;
    if (cause !== undefined) {
      this.cause = cause;
    }
  }
}
