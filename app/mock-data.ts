export type UserStatus = "active" | "inactive" | "imported" | "archived"

export interface User {
  id: string
  name: string
  email: string
  avatar: string
  permissions: string[]
  lastActive: string
  dateAdded: string
  status: UserStatus
}

const firstNames = [
  "Florence",
  "Amélie",
  "Ammar",
  "Caitlyn",
  "Sienna",
  "Olly",
  "Mathilde",
  "Jaya",
  "Marcus",
  "Olivia",
  "Emma",
  "Liam",
  "Sophia",
  "Noah",
  "Isabella",
  "Ethan",
  "Mia",
  "Mason",
  "Charlotte",
  "James",
  "Amelia",
  "Benjamin",
  "Harper",
  "Lucas",
  "Evelyn",
  "Henry",
  "Abigail",
  "Alexander",
  "Emily",
  "Sebastian",
  "Elizabeth",
  "Jack",
  "Sofia",
  "Owen",
  "Avery",
  "Theodore",
  "Ella",
  "Aiden",
  "Scarlett",
  "Samuel",
  "Grace",
  "Joseph",
  "Chloe",
  "John",
  "Victoria",
  "David",
  "Riley",
  "Wyatt",
  "Aria",
  "Matthew",
  "Lily",
  "Luke",
  "Aubrey",
  "Asher",
  "Zoey",
]

const lastNames = [
  "Shaw",
  "Laurent",
  "Foley",
  "King",
  "Hewitt",
  "Shroeder",
  "Lewis",
  "Willis",
  "Anderson",
  "Brown",
  "Davis",
  "Garcia",
  "Rodriguez",
  "Wilson",
  "Martinez",
  "Taylor",
  "Thomas",
  "Moore",
  "Jackson",
  "Martin",
  "Lee",
  "Thompson",
  "White",
  "Harris",
  "Clark",
  "Lewis",
  "Robinson",
  "Walker",
  "Young",
  "Allen",
  "King",
  "Wright",
  "Scott",
  "Torres",
  "Nguyen",
  "Hill",
  "Flores",
  "Green",
  "Adams",
  "Nelson",
  "Baker",
  "Hall",
  "Rivera",
  "Campbell",
  "Mitchell",
  "Carter",
  "Roberts",
]

const permissionSets = [
  ["Admin", "Data Export", "Data Import"],
  ["Data Export", "Data Import"],
  ["Admin"],
  ["Data Export"],
  ["Data Import"],
  ["Admin", "Data Export"],
]

const statuses: UserStatus[] = ["active", "inactive", "imported", "archived"]

function randomDate(start: Date, end: Date): string {
  const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()))
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
}

function randomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)]
}

export function generateMockUsers(count: number): User[] {
  const users: User[] = []

  for (let i = 0; i < count; i++) {
    const firstName = randomElement(firstNames)
    const lastName = randomElement(lastNames)
    const name = `${firstName} ${lastName}`
    const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@untitledui.com`
    const avatar = `/avatars/${i%16}.jpg`

    users.push({
      id: `user-${i + 1}`,
      name,
      email,
      avatar,
      permissions: randomElement(permissionSets),
      lastActive: randomDate(new Date(2025, 0, 1), new Date(2025, 3, 15)),
      dateAdded: randomDate(new Date(2022, 0, 1), new Date(2023, 11, 31)),
      status: randomElement(statuses),
    })
  }

  return users
}
