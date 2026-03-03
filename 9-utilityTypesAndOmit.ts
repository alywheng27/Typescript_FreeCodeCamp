type UserRole3 = "contributor" | "member" | "admin"

type User3 = {
  id: number
  username: string
  role: UserRole3
}

let nextUserId: number = 1

// Partial Utility Types
// - It modifies the type you pass in and turns all properties into optional properties
type UpdateUser2 = Partial<User3>

// Omit Utility Types
// - It modifies the type you pass in and removes the properties you pass in the second argument
type AddNewUser = Omit<User3, "id">

const users3: User3[] = [
  { id: nextUserId++, username: "alice", role: "contributor" },
  { id: nextUserId++, username: "bob", role: "member" },
  { id: nextUserId++, username: "charlie", role: "admin" }
]

function updateUser2(id: number, updates: UpdateUser2) {
  const selectedUser = users3.find(user3 => user3.id === id)
  if (!selectedUser) throw new Error(`User with id ${id} not found`)

  Object.assign(selectedUser, updates)
}

function addNewUser(newUser: AddNewUser): User3 {
  const user: User3 = {
    id: nextUserId++,
    ...newUser
  }
  users3.push(user)
  return user
}

addNewUser({ username: "alice", role: "member"})