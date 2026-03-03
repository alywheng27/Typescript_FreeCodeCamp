const menu = [
  { name: "Margherita", price: 8 },
  { name: "Pepperoni", price: 10 },
  { name: "Hawaiian", price: 10 },
  { name: "Veggie", price: 9 },
]

const cashInRegister = 100
const orderQueue = []
const nextOrderId = 1

function addNewPizza(pizzaObj) {
  menu.push(pizzaObj)
}

function placeOrder(pizzaName) {
  const selectedPizza = menu.find((pizza) => pizza.name === pizzaName)
  cashInRegister += selectedPizza.price
  const newOrder = { pizza: selectedPizza, status: "ordered", orderId: nextOrderId++ }
  orderQueue.push(newOrder)

  return newOrder
}

function completeOrder(orderId) {
  const order = orderQueue.find(order => order.orderId === orderId)
  order.status = "completed"

  return order
}

addNewPizza({ name: "Chicken Bacon Ranch", cost: 12 })
addNewPizza({ name: "BBQ Chicken", cost: 12 })
addNewPizza({ name: "Spicy Sausage", cost: 12 })

placeOrder("Chicken Bacon Ranch")
completeOrder("1")

console.log("Menu:", menu)
console.log("Cash In Register:", cashInRegister)
console.log("Order Queue:", orderQueue)

