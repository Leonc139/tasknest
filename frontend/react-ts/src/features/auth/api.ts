import { userSchema, type LoginInput, type RegisterInput, type User } from "@/features/auth/schema";
import { request } from "@/lib/request";

const AUTH_URL = `${import.meta.env.VITE_API_URL}/auth`

export async function login(input: LoginInput): Promise<User> {
    const response = await request(`${AUTH_URL}/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(input),
    });

    if (response.status === 401) throw new Error("Email atau password salah")
    if (!response.ok) throw new Error(`Gagal melakukan login (status ${response.status})`)

    const data = await response.json()

    return userSchema.parse(data)
}

export async function register(input: RegisterInput): Promise<User> {
    const response = await request(`${AUTH_URL}/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(input),
    });

    if (response.status === 409) throw new Error("Email atau username sudah dipakai")
    if (!response.ok) throw new Error(`Gagal mendaftar (status ${response.status})`)

    const data = await response.json()

    return userSchema.parse(data)
}

export async function logout(): Promise<void> {
    const response = await request(`${AUTH_URL}/logout`, {
        method: 'POST'
    });

    if (!response.ok) throw new Error(`Gagal logout (status ${response.status})`)
}

export async function getMe(): Promise<User | null> {
    const response = await request(`${AUTH_URL}/me`);

    if (response.status === 401) return null
    if (!response.ok) throw new Error(`Gagal memeriksa login (status ${response.status})`)

    const data = await response.json()

    return userSchema.parse(data)
}