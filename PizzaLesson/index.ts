// type Menu = {
//   name: string
//   price: number
// }[]

type Pizza = {
  id: number
  name: string
  price: number
}

type AddNewPizza = Omit<Pizza, "id">

type Order = {
  pizza: Pizza
  status: "ordered" | "completed"
  orderId: number
}

let cashInRegister: number = 100
let orderQueue: Array<Order> = []
let nextOrderId: number = 1
let nextPizzaId: number = 1

const menu: Array<Pizza> = [
  { id: nextPizzaId++, name: "Margherita", price: 8 },
  { id: nextPizzaId++, name: "Pepperoni", price: 10 },
  { id: nextPizzaId++, name: "Hawaiian", price: 10 },
  { id: nextPizzaId++, name: "Veggie", price: 9 }
]

function addNewPizza(pizzaObj: AddNewPizza): Pizza {
  const newPizza: Pizza = {
    id: nextPizzaId++,
    ...pizzaObj
  }
  menu.push(newPizza)

  return newPizza
}

function placeOrder(pizzaName: string): Order {
  const selectedPizza = menu.find((pizza) => pizza.name === pizzaName)
  if (!selectedPizza) {
    throw new Error()
  }
  cashInRegister += selectedPizza.price
  const newOrder: Order = { pizza: selectedPizza, status: "ordered", orderId: nextOrderId++ }
  orderQueue.push(newOrder)

  return newOrder
} 

function completeOrder(orderId: number): Order {
  const order = orderQueue.find(order => order.orderId === orderId)
  if (!order) {
    throw new Error()
  }
  order.status = "completed"

  return order
}

export function getPizzaDetail(identifier: number | string): Pizza | undefined {
  // type narrowing: when we know the type of the variable, we can use it to narrow down the type of the variable
  // in this case, we know that identifier is either a number or a string
  // so we can use the typeof operator to narrow down the type of the variable
  // if the variable is a string, we can use the toLocaleLowerCase() method to compare the name of the pizza
  // if the variable is a number, we can use the id property to compare the id of the pizza
  // if the variable is a string, we can use the toLocaleLowerCase() method to compare the name of the pizza
  if (typeof identifier === "string") {
    return menu.find(pizza => pizza.name.toLocaleLowerCase() === identifier.toLocaleLowerCase())
  } else if (typeof identifier === "number") {
    return menu.find(pizza => pizza.id === identifier)
  } else {
    throw new Error()
  }
}

addNewPizza({ name: "Chicken Bacon Ranch", price: 12 })
addNewPizza({ name: "BBQ Chicken", price: 12 })
addNewPizza({ name: "Spicy Sausage", price: 12 })

placeOrder("Chicken Bacon Ranch")
completeOrder(1)

console.log("Menu:", menu)
console.log("Cash In Register:", cashInRegister)
console.log("Order Queue:", orderQueue)



export {}
