import { createContext } from 'react'
import type { Credentials, User } from '../types/auth'

export interface AuthContextValue {
    user: User | null
    isAuthenticated: boolean
    login: (credentials: Credentials) => Promise<void>
    logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)