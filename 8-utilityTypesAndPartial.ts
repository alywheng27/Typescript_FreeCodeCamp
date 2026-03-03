type UserRole2 = "contributor" | "member" | "admin"

type User2 = {
  id: number
  username: string
  role: UserRole2
}

// Partial Utility Types
// - It modifies the type you pass in and turns all properties into optional properties
type UpdateUser = Partial<User2>

const users2: User2[] = [
  { id: 1, username: "alice", role: "contributor" },
  { id: 2, username: "bob", role: "member" },
  { id: 3, username: "charlie", role: "admin" }
]

function updateUser(id: number, updates: UpdateUser) {
  const selectedUser = users2.find(user2 => user2.id === id)
  if (!selectedUser) throw new Error(`User with id ${id} not found`)

  Object.assign(selectedUser, updates)
}

updateUser(1, { username: "alice"})
updateUser(2, { role: "contributor"})