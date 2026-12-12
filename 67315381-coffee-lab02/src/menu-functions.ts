import type { Coffee, CoffeeType } from './coffee.ts'

export function listAvailable(menu: Coffee[]): Coffee[] {
  return menu.filter((item) => item.available)
}

export function findCoffee(menu: Coffee[], id: number): Coffee | undefined {
  return menu.find((item) => item.id === id)
}

export function orderTotal(menu: Coffee[], ids: number[]): number {
  let total = 0
  for (const id of ids) {
    const coffee = findCoffee(menu, id)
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

export function addCoffee(menu: Coffee[], coffee: Coffee): void {
  if (menu.some((item) => item.id === coffee.id)) {
    throw new Error(`id ${coffee.id} ซ้ำ`)
  }
  menu.push(coffee)
}

export function removeCoffee(menu: Coffee[], id: number): boolean {
  const index = menu.findIndex((item) => item.id === id)
  if (index === -1) return false
  menu.splice(index, 1)
  return true
}

export function averagePrice(menu: Coffee[]): number {
  if (menu.length === 0) return 0
  const total = menu.reduce((sum, item) => sum + item.price, 0)
  return total / menu.length
}

export function listByPriceRange(menu: Coffee[], min: number, max: number): Coffee[] {
  return menu.filter((item) => item.price >= min && item.price <= max)
}

export function countByType(menu: Coffee[]): Record<CoffeeType, number> {
  const counts: Record<CoffeeType, number> = { hot: 0, iced: 0, frappe: 0 }
  for (const item of menu) {
    counts[item.type]++
  }
  return counts
}