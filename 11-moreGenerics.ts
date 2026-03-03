type Pizza = {
  id: number
  name: string
  price: number
}

interface Pizza2 {
  id: number
  name: string
  price: number
}

type Order = {
  pizza: Pizza
  status: "ordered" | "completed"
  orderId: number
}

let nextPizzaId: number = 1
let nextOrderId: number = 1
let orderQueue: Array<Order> = []

const menu: Array<Pizza> = [
  { id: nextPizzaId++, name: "Margherita", price: 8 },
  { id: nextPizzaId++, name: "Pepperoni", price: 10 },
  { id: nextPizzaId++, name: "Hawaiian", price: 10 },
  { id: nextPizzaId++, name: "Veggie", price: 9 }
]

function addToArray<T>(array: T[], item: T): T[] {
  array.push(item)
  return array
}

const addToArray2 = <T>(array: T[], item: T): T[] => {
  array.push(item)
  return array
}

addToArray<Pizza>(menu, { id: nextPizzaId++, name: "Margherita", price: 8 })
addToArray<Order>(orderQueue, { orderId: nextOrderId++, pizza: menu[2], status: "completed"})