import type { Credentials, User } from '../types/auth'

const STORAGE_KEY = 'gif-finder:user'
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MIN_PASSWORD_LENGTH = 6

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export const login = async ({ email, password }: Credentials): Promise<User> => {
    await wait(800)

    if (!EMAIL_REGEX.test(email)) {
        throw new Error('Escribe un correo válido')
    }

    if (password.length < MIN_PASSWORD_LENGTH) {
        throw new Error(`La contraseña debe tener mínimo ${MIN_PASSWORD_LENGTH} caracteres`)
    }

    const name = email.split('@')[0]
    return { name, email }
}

export const saveUser = (user: User): void => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
}

export const getStoredUser = (): User | null => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY)
        return stored ? (JSON.parse(stored) as User) : null
    } catch {
        return null
    }
}

export const clearUser = (): void => {
    localStorage.removeItem(STORAGE_KEY)
}