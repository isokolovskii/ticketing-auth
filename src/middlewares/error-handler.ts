import { Request, Response, NextFunction } from 'express'

import { GenericError } from '../errors'

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof GenericError) {
    return res.status(err.statusCode).send({ errors: err.serializeError() })
  }

  res.status(400).send({ errors: [{ message: 'Something went wrong' }] })
}
