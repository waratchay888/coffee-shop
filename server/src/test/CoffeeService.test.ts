import { describe, it, expect } from 'vitest'
import { CoffeeService } from '../services/CoffeeService.ts'
import type { Coffee } from '../coffee.ts'

const testMenu: Coffee[] = [
  {
    id: 1,
    name: 'Espresso',
    price: 50,
    type: 'hot',
    available: true,
  },
  {
    id: 2,
    name: 'Latte',
    price: 70,
    type: 'iced',
    available: true,
  },
]

describe('CoffeeService', () => {
  it('should return all coffees', () => {
    const service = new CoffeeService(testMenu)
    expect(service.getAll()).toHaveLength(2)
  })

  it('should return a coffee by ID', () => {
    const service = new CoffeeService(testMenu)
    expect(service.getById(1)?.name).toBe('Espresso')
  })

  it('should return undefined when coffee is not found', () => {
    const service = new CoffeeService(testMenu)
    expect(service.getById(999)).toBeUndefined()
  })

  it('should create a new coffee', () => {
    const service = new CoffeeService(testMenu)
    const coffee = service.create({
      name: 'Mocha',
      price: 75,
      type: 'hot',
      available: true,
    })
    expect(coffee.id).toBe(3)
  })

  it('should update coffee information', () => {
    const service = new CoffeeService(testMenu)
    const coffee = service.update(1, { name: 'Espresso New' })
    expect(coffee?.name).toBe('Espresso New')
  })

  it('should update coffee available status to false', () => {
    const service = new CoffeeService(testMenu)
    const coffee = service.update(1, { available: false })
    expect(coffee?.available).toBe(false)
  })

  it('should return undefined when updating a missing coffee', () => {
    const service = new CoffeeService(testMenu)
    expect(service.update(999, { available: false })).toBeUndefined()
  })
})