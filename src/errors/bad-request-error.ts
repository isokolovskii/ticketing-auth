import { GenericError } from './generic-error';

export class BadRequestError extends GenericError {
  statusCode = 400

  constructor(private readonly reason: string) {
    super('BadRequestError')

    Object.setPrototypeOf(this, BadRequestError.prototype)
  }

  serializeError = () => [{ message: this.reason }]
}
