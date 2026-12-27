
import type { Coffee } from '../coffee.ts'
import { initialMenu } from '../coffee.ts'

export class CoffeeService {
  private coffees: Coffee[]
  private nextId: number

  constructor(menu: Coffee[] = initialMenu) {
    this.coffees = menu.map((coffee) => ({ ...coffee }))
    this.nextId =
      Math.max(...this.coffees.map((coffee) => coffee.id), 0) + 1
  }

  getAll(): Coffee[] {
    return this.coffees.map((coffee) => ({ ...coffee }))
  }

  getById(id: number): Coffee | undefined {
    const coffee = this.coffees.find((item) => item.id === id)
    return coffee ? { ...coffee } : undefined
  }

  create(data: Omit<Coffee, 'id'>): Coffee {
    const coffee: Coffee = {
      id: this.nextId++,
      ...data,
    }

    this.coffees.push(coffee)
    return { ...coffee }
  }

  update(
    id: number,
    data: Partial<Omit<Coffee, 'id'>>
  ): Coffee | undefined {
    const index = this.coffees.findIndex((item) => item.id === id)

    if (index === -1) {
      return undefined
    }

    this.coffees[index] = {
      ...this.coffees[index],
      ...data,
      id,
    }

    return { ...this.coffees[index] }
  }
}
