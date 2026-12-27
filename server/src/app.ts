
import { Hono } from 'hono'
import { coffeeRoutes } from './routes/coffees.ts'

type User = {
  id: number
  email: string
  name: string
  lastname: string
}

const users: User[] = []
let nextUserId = 1

export const app = new Hono()

// HELLO API
app.get('/api/hello', (c) => {
  return c.json({ message: 'Hello Hono server' })
})

// GET users
app.get('/api/users', (c) => {
  return c.json(users)
})

// POST users
app.post('/api/users', async (c) => {
  const body = await c.req.json<Partial<User>>()

  if (!body.email || !body.name || !body.lastname) {
    return c.json({ error: 'Invalid user data' }, 400)
  }

  const user: User = {
    id: nextUserId++,
    email: body.email,
    name: body.name,
    lastname: body.lastname,
  }

  users.push(user)

  return c.json(user, 201)
})

// GET user by ID
app.get('/api/users/:id', (c) => {
  const id = Number(c.req.param('id'))
  const user = users.find((item) => item.id === id)

  if (!user) {
    return c.json({ error: 'User not found' }, 404)
  }

  return c.json(user)
})

// PATCH user
app.patch('/api/users/:id', async (c) => {
  const id = Number(c.req.param('id'))
  const index = users.findIndex((item) => item.id === id)

  if (index === -1) {
    return c.json({ error: 'User not found' }, 404)
  }

  const body = await c.req.json<Partial<User>>()

  users[index] = {
    ...users[index],
    ...body,
    id: users[index].id,
  }

  return c.json(users[index])
})

// DELETE user
app.delete('/api/users/:id', (c) => {
  const id = Number(c.req.param('id'))
  const index = users.findIndex((item) => item.id === id)

  if (index === -1) {
    return c.json({ error: 'User not found' }, 404)
  }

  users.splice(index, 1)

  return c.body(null, 204)
})

// COFFEE API
app.route('/api/coffees', coffeeRoutes)
