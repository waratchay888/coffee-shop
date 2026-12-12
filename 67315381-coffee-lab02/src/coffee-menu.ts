import type { Coffee, CoffeeType } from './coffee.ts'

export class CoffeeMenu {
  #items: Coffee[]

  constructor(items: Coffee[]) {
    this.#items = [...items]
  }

  get count(): number {
    return this.#items.length
  }

  listAvailable(): Coffee[] {
    return this.#items.filter((item) => item.available)
  }

  listByType(type: CoffeeType): Coffee[] {
    return this.#items.filter((item) => item.type === type)
  }

  findById(id: number): Coffee | undefined {
    return this.#items.find((item) => item.id === id)
  }

  add(coffee: Coffee): void {
    if (this.#items.some((item) => item.id === coffee.id)) {
      throw new Error(`id ${coffee.id} ซ้ำ`)
    }
    this.#items.push(coffee)
  }

  remove(id: number): boolean {
    const index = this.#items.findIndex((item) => item.id === id)
    if (index === -1) return false
    this.#items.splice(index, 1)
    return true
  }

  orderTotal(ids: number[]): number {
    let total = 0
    for (const id of ids) {
      const coffee = this.findById(id)
      if (!coffee) {
        throw new Error(`ไม่มีเมนู id ${id}`)
      }
      if (!coffee.available) {
        throw new Error(`${coffee.name} หมดชั่วคราว`)
      }
      total += coffee.price
    }
    return total
  }

  averagePrice(): number {
    if (this.#items.length === 0) return 0
    const total = this.#items.reduce((sum, item) => sum + item.price, 0)
    return total / this.#items.length
  }
}