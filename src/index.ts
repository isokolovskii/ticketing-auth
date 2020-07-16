import express from 'express'
import 'express-async-errors'
import { json } from 'body-parser'
import mongoose from 'mongoose'

import { currentUserRouter, signInRouter, signUpRouter, signOutRouter } from './routes'
import { errorHandler } from './middlewares'
import { NotFoundError } from './errors'

const app = express()
app.use(json())

app.use(currentUserRouter)
app.use(signInRouter)
app.use(signOutRouter)
app.use(signUpRouter)

app.all('*', () => {
  throw new NotFoundError()
})

app.use(errorHandler)

const bootstrap = async () => {
  try {
    await mongoose.connect('mongodb://auth-db-service:27017/auth', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      useCreateIndex: true,
    })
    console.log('Connected to MongoDB')
  } catch (err) {
    console.error(err)
  } finally {
    app.listen(3000, () => {
      console.log('Listening on port 3000!')
    })
  }
}

bootstrap()
