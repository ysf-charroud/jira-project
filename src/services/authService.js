// Fake "backend" for the demo: users and the session live in localStorage.
// Passwords are salted + hashed (SHA-256) so they are not stored in clear text,
// but this is NOT real security. A real backend would replace this file.

const USERS_KEY = 'library.users'
const SESSION_KEY = 'library.session'

const readUsers = () => JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
const writeUsers = (users) => localStorage.setItem(USERS_KEY, JSON.stringify(users))

const toHex = (buffer) =>
  [...new Uint8Array(buffer)].map((b) => b.toString(16).padStart(2, '0')).join('')

async function hashPassword(password, salt) {
  const data = new TextEncoder().encode(salt + password)
  return toHex(await crypto.subtle.digest('SHA-256', data))
}

const publicUser = ({ id, name, email, role }) => ({ id, name, email, role })

export async function register({ name, email, password }) {
  const cleanEmail = email.trim().toLowerCase()
  const users = readUsers()
  if (users.some((u) => u.email === cleanEmail)) {
    throw new Error('An account with this email already exists.')
  }
  const salt = toHex(crypto.getRandomValues(new Uint8Array(16)))
  const user = {
    id: crypto.randomUUID(),
    name: name.trim(),
    email: cleanEmail,
    role: 'member',
    salt,
    passwordHash: await hashPassword(password, salt),
  }
  writeUsers([...users, user])
  localStorage.setItem(SESSION_KEY, JSON.stringify(publicUser(user)))
  return publicUser(user)
}

export async function login({ email, password }) {
  const cleanEmail = email.trim().toLowerCase()
  const user = readUsers().find((u) => u.email === cleanEmail)
  // Same message for unknown email and wrong password on purpose.
  const invalid = new Error('Invalid email or password.')
  if (!user) throw invalid
  if ((await hashPassword(password, user.salt)) !== user.passwordHash) throw invalid
  localStorage.setItem(SESSION_KEY, JSON.stringify(publicUser(user)))
  return publicUser(user)
}

export function logout() {
  localStorage.removeItem(SESSION_KEY)
}

export function getSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY))
  } catch {
    return null
  }
}
