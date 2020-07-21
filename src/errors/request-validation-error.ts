import { ValidationError } from 'express-validator'

import { GenericError } from './generic-error'

export class RequestValidationError extends GenericError {
  statusCode = 422

  constructor(private readonly errors: ValidationError[]) {
    super('RequestValidationError')

    Object.setPrototypeOf(this, RequestValidationError.prototype)
  }

  serializeError = () => this.errors.map((error) => ({ message: String(error.msg), field: error.param }))
}
