import { useEffect, useState, useCallback } from 'react'
import type { ReactNode } from 'react'
import type { User, Credentials } from '../types/auth'
import { authApi, ApiError } from '../api/auth'
import { AuthContext } from './AuthContext'

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true)
    const [sessionError, setSessionError] = useState<string | null>(null)

    useEffect(() => {
        let active = true
        async function restore() {
            try {
                const token = localStorage.getItem('token')
                if (!token) return
                const profile = await authApi.me(token)
                if (active) setUser(profile)
            } catch (error) {
                if (!active) return
                if (error instanceof ApiError && error.status === 401) {
                    localStorage.removeItem('token')
                } else {
                    setSessionError('Сервер недоступен. Обновите страницу.')
                }
            } finally {
                if (active) setLoading(false)
            }
        }
        void restore()
        return () => { active = false }
    }, [])

    async function login(body: Credentials) {
        const result = await authApi.login(body)
        localStorage.setItem('token', result.token)
        setUser(result.user)
        setSessionError(null)
    }

    const logout = useCallback(() => {
        localStorage.removeItem('token')
        setUser(null)
        setSessionError(null)
    }, [])

    return (
         <AuthContext.Provider value={{
             user, loading, sessionError, login, logout
         }}>
             {children}
         </AuthContext.Provider>
    )
}
