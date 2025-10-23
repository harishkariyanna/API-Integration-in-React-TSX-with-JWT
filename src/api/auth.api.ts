import { http } from "./http";



export interface LoginRequest {
    username: string
    password: string
}

export interface LoginResponse {
    token: string
    role: string
}

export async function login(credentials: LoginRequest): Promise<LoginResponse> {
    const { data } = await http.post<LoginResponse>('/Token/login', credentials)
    return data
}