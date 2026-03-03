type Person = {
  name: string
  age: number
  isStudent: boolean
}


let person1: Person = {
  name: "Aly",
  age: 30,
  isStudent: false
}

let person2: Person = {
  name: "Mama",
  age: 32,
  isStudent: true
}

let people: Person[] = [person1, person2]
// let people: Array<Person> = [person1, person2]