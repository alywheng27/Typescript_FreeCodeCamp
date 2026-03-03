/**
 * Generics
 * 1. Add Flexibility to existing functions, types, etc.
 * 2. Act like function parameters, but for types
 * 3. Use angle bracket syntax <>
 */

const gameScores = [14, 12, 16, 18, 20]
const favoriteThings = ["raindrops on roses", "whiskers on kittens", "bright copper kettles", "warm woolen mittens"]
const voters = [
  {
    name: "Aly",
    age: 42,
  },
  {
    name: "Mama",
    age: 40,
  }
]

function getLastItem<T>(array: T[]): T {
  return array[array.length - 1]
}

console.log(getLastItem(gameScores))
console.log(getLastItem(favoriteThings))
console.log(getLastItem(voters))