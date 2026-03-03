type Address = {
  city: string
  country: string
  zipCode: number
}

type Person = {
  name: string
  age: number
  isStudent: boolean
  address?: Address
}


let person1: Person = {
  name: "Aly",
  age: 30,
  isStudent: false,
}

let person2: Person = {
  name: "Mama",
  age: 32,
  isStudent: true,
  address: {
    city: "Bongao",
    country: "Philippines",
    zipCode: 7500
  }
}

function displayPerson(person: Person) {
  console.log(`${person.name} lives at ${person.address?.city}` )
}

displayPerson(person1)