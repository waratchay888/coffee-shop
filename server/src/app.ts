
import { initialMenu } from './coffee.ts'
import type { Coffee } from './coffee.ts'
import { Hono } from 'hono'

type User = {
  id: number
  email: string
  name: string
  lastname: string
}

// ==================== USERS ====================

const users: User[] = []
let nextUserId = 1

// ==================== COFFEES ====================

const coffees: Coffee[] = initialMenu.map((coffee) => ({ ...coffee }))
let nextCoffeeId = Math.max(...coffees.map((coffee) => coffee.id), 0) + 1

// ==================== APP ====================

export const app = new Hono()

// GET Hello
app.get('/api/hello', (c) => {
  return c.json({ message: 'Hello Hono server' })
})

// ==================== USER API ====================

// GET users
app.get('/api/users', (c) => {
  return c.json(users)
})

// POST users
app.post('/api/users', async (c) => {
  const body = await c.req.json<Partial<User>>()

  if (!body.email || !body.name || !body.lastname) {
    return c.json(
      { error: 'email, name และ lastname เป็นข้อมูลที่จำเป็น' },
      400
    )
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
    return c.json({ error: 'ไม่พบผู้ใช้' }, 404)
  }

  return c.json(user)
})

// PATCH user
app.patch('/api/users/:id', async (c) => {
  const id = Number(c.req.param('id'))
  const index = users.findIndex((item) => item.id === id)

  if (index === -1) {
    return c.json({ error: 'ไม่พบผู้ใช้' }, 404)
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
    return c.json({ error: 'ไม่พบผู้ใช้' }, 404)
  }

  users.splice(index, 1)

  return c.body(null, 204)
})

// ==================== COFFEE API ====================

// GET coffees ทั้งหมด
app.get('/api/coffees', (c) => {
  return c.json(coffees)
})

// GET coffee ตาม ID
app.get('/api/coffees/:id', (c) => {
  const id = Number(c.req.param('id'))
  const coffee = coffees.find((item) => item.id === id)

  if (!coffee) {
    return c.json({ error: 'ไม่พบเมนูกาแฟ' }, 404)
  }

  return c.json(coffee)
})

// POST เพิ่ม coffee
app.post('/api/coffees', async (c) => {
  const body = await c.req.json<Partial<Coffee>>()

  if (
    typeof body.name !== 'string' ||
    !body.name.trim() ||
    typeof body.price !== 'number' ||
    body.price <= 0 ||
    !['hot', 'iced', 'frappe'].includes(body.type ?? '')
  ) {
    return c.json({ error: 'ข้อมูลกาแฟไม่ถูกต้อง' }, 400)
  }

  const newCoffee: Coffee = {
    id: nextCoffeeId++,
    name: body.name,
    price: body.price,
    type: body.type!,
    available: body.available ?? true,
  }

  coffees.push(newCoffee)

  return c.json(newCoffee, 201)
})
