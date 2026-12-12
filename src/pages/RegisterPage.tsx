import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authApi, ApiError } from '../api/auth'

export function RegisterPage() {
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [error, setError] = useState('')
    const [pending, setPending] = useState(false)

    async function submit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()
        if (pending) return
        setError('')
        if (password !== confirmPassword) {
            setError('Пароли не совпадают')
            return
        }
        setPending(true)
        try {
            await authApi.register({ email, password })
            navigate('/login', { replace: true })
        } catch (e) {
            if (e instanceof ApiError && e.status === 409) {
                setError('Почта уже занята')
            } else {
                setError(e instanceof Error ? e.message : 'Ошибка регистрации')
            }
        } finally { setPending(false) }
    }

    return <form className="auth-card" onSubmit={submit}>
        <h1>Регистрация</h1>
        <input type="email" aria-label="Почта" placeholder="Почта" required value={email}
            onChange={e => setEmail(e.target.value)} />
        <input type="password" aria-label="Пароль" placeholder="Пароль" required minLength={8}
            value={password} onChange={e => setPassword(e.target.value)} />
        <input type="password" aria-label="Повторите пароль" placeholder="Повторите пароль" required value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)} />
        {error && <p role="alert">{error}</p>}
        <button disabled={pending}>Зарегистрироваться</button>
        <Link to="/login">Вход</Link>
    </form>
}
