import api from './client'

export interface LoginRequest {
    email: string
    password: string
}

export interface LoginResponse {
    access_token: string
    expires_at: number
}

export interface RegisterRequest {
    firstname: string,
    lastname: string,
    email: string,
    password: string
}

export interface RegisterResponse {
    access_token: string
    expires_at: number
}

export const authApi = {

    async login(data: LoginRequest): Promise<LoginResponse> {
        const res = await api.post('/v1/auth/login', data)
        return res.data
    },
    async register(data: RegisterRequest): Promise<RegisterResponse> {
        const res = await api.post('/v1/auth/register', data)
        return res.data
    }

}

