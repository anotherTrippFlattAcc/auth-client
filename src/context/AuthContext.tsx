import { createContext } from 'react'
import type { User, Credentials } from '../types/auth'

export interface AuthValue {
    user: User | null
    loading: boolean
    sessionError: string | null
    login: (body: Credentials) => Promise<void>
    logout: () => void
}

export const AuthContext = createContext<AuthValue | null>(null)
