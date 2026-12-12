import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authApi, ApiError } from '../api/auth'
import { useAuth } from '../hooks/useAuth'

export function ProfilePage() {
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const [pending, setPending] = useState(false)
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')
    const checking = useRef(false)

    const checkSession = useCallback(async () => {
        if (checking.current) return

        const token = localStorage.getItem('token')
        if (!token) {
            logout()
            navigate('/login', { replace: true })
            return
        }

        checking.current = true
        setPending(true)
        setMessage('')
        setError('')

        try {
            await authApi.me(token)
            if (localStorage.getItem('token') === token) {
                setMessage('Сессия действительна')
            }
        } catch (e) {
            if (localStorage.getItem('token') !== token) return
            if (e instanceof ApiError && e.status === 401) {
                logout()
                navigate('/login', { replace: true })
            } else {
                setError('Не удалось проверить сессию. Попробуйте ещё раз.')
            }
        } finally {
            checking.current = false
            setPending(false)
        }
    }, [logout, navigate])

    useEffect(() => {
        const interval = window.setInterval(() => {
            void checkSession()
        }, 60_000)

        return () => {
            window.clearInterval(interval)
        }
    }, [checkSession])

    return <section className="auth-card">
        <h1>Личный кабинет</h1>
        <p>Почта: {user?.email}</p>
        <button onClick={checkSession} disabled={pending}>
            Проверить сессию
        </button>
        {message && <p role="status">{message}</p>}
        {error && <p role="alert">{error}</p>}
        <button onClick={() => {
            logout()
            navigate('/login', { replace: true })
        }}>Выйти</button>
    </section>
}
