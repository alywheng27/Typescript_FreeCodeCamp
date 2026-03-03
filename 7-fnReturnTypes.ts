type UserRole = "guest" | "member" | "admin"

type User = {
  username: string
  role: UserRole
}

const users: User[] = [
  { username: "alice", role: "guest" },
  { username: "bob", role: "member" },
  { username: "charlie", role: "admin" }
]

function fetchUserDetails(username: string): User {
  const user = users.find(user => user.username === username)
  if (!user) throw new Error(`User with username ${username} not found`)

    return user
}