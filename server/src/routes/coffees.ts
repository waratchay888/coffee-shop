
import { Hono } from 'hono'
import { CoffeeService } from '../services/CoffeeService.ts'
import type { CoffeeType } from '../coffee.ts'

const coffeeService = new CoffeeService()

export const coffeeRoutes = new Hono()

// GET all coffees
coffeeRoutes.get('/', (c) => {
  return c.json(coffeeService.getAll())
})

// GET coffee by ID
coffeeRoutes.get('/:id', (c) => {
  const id = Number(c.req.param('id'))

  if (!Number.isInteger(id) || id <= 0) {
    return c.json({ error: 'Invalid coffee ID' }, 400)
  }

  const coffee = coffeeService.getById(id)

  if (!coffee) {
    return c.json({ error: 'Coffee not found' }, 404)
  }

  return c.json(coffee)
})

// POST create coffee
coffeeRoutes.post('/', async (c) => {
  const body = await c.req.json<{
    name?: string
    price?: number
    type?: CoffeeType
    available?: boolean
  }>()

  if (
    typeof body.name !== 'string' ||
    !body.name.trim() ||
    typeof body.price !== 'number' ||
    !Number.isFinite(body.price) ||
    body.price <= 0 ||
    !['hot', 'iced', 'frappe'].includes(body.type ?? '') ||
    (body.available !== undefined &&
      typeof body.available !== 'boolean')
  ) {
    return c.json({ error: 'Invalid coffee data' }, 400)
  }

  const coffee = coffeeService.create({
    name: body.name.trim(),
    price: body.price,
    type: body.type!,
    available: body.available ?? true,
  })

  return c.json(coffee, 201)
})

// PATCH update coffee
coffeeRoutes.patch('/:id', async (c) => {
  const id = Number(c.req.param('id'))

  if (!Number.isInteger(id) || id <= 0) {
    return c.json({ error: 'Invalid coffee ID' }, 400)
  }

  const body = await c.req.json<{
    name?: string
    price?: number
    type?: CoffeeType
    available?: boolean
  }>()

  if (
    Object.keys(body).length === 0 ||
    (body.name !== undefined &&
      (typeof body.name !== 'string' || !body.name.trim())) ||
    (body.price !== undefined &&
      (typeof body.price !== 'number' ||
        !Number.isFinite(body.price) ||
        body.price <= 0)) ||
    (body.type !== undefined &&
      !['hot', 'iced', 'frappe'].includes(body.type)) ||
    (body.available !== undefined &&
      typeof body.available !== 'boolean')
  ) {
    return c.json({ error: 'Invalid coffee data' }, 400)
  }

  const coffee = coffeeService.update(id, body)

  if (!coffee) {
    return c.json({ error: 'Coffee not found' }, 404)
  }

  return c.json(coffee, 200)
})
