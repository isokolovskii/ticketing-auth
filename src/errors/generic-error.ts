export abstract class GenericError extends Error {
  public abstract readonly statusCode: number

  constructor(message?: string) {
    super(message)

    Object.setPrototypeOf(this, GenericError.prototype)
  }

  public abstract serializeError(): SerializedError
}

export type SerializedError = {
  message: string
  field?: string
}[]
