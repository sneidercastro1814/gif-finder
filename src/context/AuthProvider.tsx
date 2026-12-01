import { useState, type ReactNode } from 'react'
import { clearUser, getStoredUser, login as loginRequest, saveUser } from '../services/authService'
import type { Credentials, User } from '../types/auth'
import { AuthContext } from './AuthContext'

interface AuthProviderProps {
    children: ReactNode
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
    const [user, setUser] = useState<User | null>(() => getStoredUser())

    const login = async (credentials: Credentials) => {
        const loggedUser = await loginRequest(credentials)
        saveUser(loggedUser)
        setUser(loggedUser)
    }

    const logout = () => {
        clearUser()
        setUser(null)
    }

    return (
        <AuthContext value={{ user, isAuthenticated: user !== null, login, logout }}>
            {children}
        </AuthContext>
    )
}