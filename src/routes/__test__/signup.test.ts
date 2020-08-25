// @ts-ignore
import request from 'supertest'

import { app } from '../../app'

it('return a 201 on successful signup', async () =>
  request(app)
    .post('/api/users/signup')
    .send({
      email: 'test@email.dev',
      password: 'testpassword',
    })
    .expect(201))

it('return a 422 with an invalid email', async () =>
  request(app)
    .post('/api/users/signup')
    .send({
      email: 'invalid_email',
      password: 'testpassword',
    })
    .expect(422))

it('return a 422 with an invalid password', async () =>
  request(app)
    .post('/api/users/signup')
    .send({
      email: 'test@email.dev',
      password: 'p',
    })
    .expect(422))

it('return a 422 with missing email and password', async () => {
  await request(app)
    .post('/api/users/signup')
    .send({
      email: 'test@email.dev',
    })
    .expect(422)

  return request(app)
    .post('/api/users/signup')
    .send({
      password: 'testpassword',
    })
    .expect(422)
})

it('dissalows duplicate email', async () => {
  await request(app)
    .post('/api/users/signup')
    .send({
      email: 'test@email.dev',
      password: 'testpassword',
    })
    .expect(201)

  return request(app)
    .post('/api/users/signup')
    .send({
      email: 'test@email.dev',
      password: 'testpassword',
    })
    .expect(400)
})

it('sets a cookie after successful signup', async () => {
  const response = await request(app)
    .post('/api/users/signup')
    .send({
      email: 'test@email.dev',
      password: 'testpassword',
    })
    .expect(201)

  expect(response.get('Set-Cookie')).toBeDefined()
})
