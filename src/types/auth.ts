export interface User {
    id: string
    email: string
}

export interface Credentials {
    email: string
    password: string
}

export interface LoginResponse {
    token: string
    user: User
}
