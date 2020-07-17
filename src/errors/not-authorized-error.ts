import { GenericError } from './generic-error';

export class NotAuthorizedError extends GenericError {
  statusCode = 401

  constructor() {
    super('NotAuthorized')

    Object.setPrototypeOf(this, NotAuthorizedError.prototype)
  }

  serializeError = () => [{ message: 'Not authorized' }]
}
