import { GenericError } from './generic-error'

export class DatabaseConnectionError extends GenericError {
  statusCode = 500
  private readonly reason = 'Error connection to database'

  constructor() {
    super('DatabaseConnectionError')

    Object.setPrototypeOf(this, DatabaseConnectionError.prototype)
  }

  serializeError = () => [{ message: this.reason }]
}
