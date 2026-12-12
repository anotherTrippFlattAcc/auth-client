import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export function LoginPage() {
    const { login } = useAuth()
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [pending, setPending] = useState(false)

    async function submit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()
        if (pending) return
        setError('')
        setPending(true)
        try {
            await login({ email, password })
            navigate('/profile', { replace: true })
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Ошибка входа')
        } finally { setPending(false) }
    }
    return <form className="auth-card" onSubmit={submit}>
        <h1>Вход</h1>
        <input type="email" aria-label="Почта" placeholder="Почта" required value={email}
            onChange={e => setEmail(e.target.value)} />
        <input type="password" aria-label="Пароль" placeholder="Пароль" required value={password}
            onChange={e => setPassword(e.target.value)} />
        {error && <p role="alert">{error}</p>}
        <button disabled={pending}>Войти</button>
        <Link to="/register">Регистрация</Link>
    </form>
}
