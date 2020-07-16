import { GenericError } from './generic-error';

export class NotFoundError extends GenericError {
  statusCode = 404

  constructor() {
    super('NotFoundError')

    Object.setPrototypeOf(this, NotFoundError.prototype)
  }

  serializeError = () => [{ message: 'Not found' }]
}
