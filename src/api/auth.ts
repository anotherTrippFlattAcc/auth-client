import type { User, Credentials, LoginResponse }
    from '../types/auth'

const BASE = 'http://localhost:3000'

export class ApiError extends Error {
    constructor(public status: number, message: string) {
        super(message)
    }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
    const res = await fetch(BASE + path, init)
    const data = await res.json()
    if (!res.ok) {
        throw new ApiError(res.status, data.message || 'Ошибка API')
    }
    return data as T
}

function post<T>(path: string, body: Credentials) {
    return request<T>(path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    })
}

export const authApi = {
     register: (body: Credentials) => post<User>('/auth/register', body),
     login: (body: Credentials) => post<LoginResponse>('/auth/login', body),
     me: (token: string) => request<User>('/auth/me', {
         headers: { Authorization: `Bearer ${token}` },
     }),
}
