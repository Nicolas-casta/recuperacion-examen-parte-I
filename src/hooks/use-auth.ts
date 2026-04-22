import { useState } from 'react'
import type { LoginCredentials } from '../types/auth'

export function useAuthNcd() {
    const [token, setToken] = useState<string | null>(
        localStorage.getItem('token')
    )
    const [error, setError] = useState<string | null>(null)

    function login({ username, password }: LoginCredentials) {
        // Usuarios válidos de prueba
        const usuarios: Record<string, string> = {
            admin: 'admin123',
            nicolas: 'recetas2026',
        }

        if (usuarios[username] === password) {
            const fakeToken = btoa(username) // token simple en base64
            localStorage.setItem('token', fakeToken)
            setToken(fakeToken)
            setError(null)
        } else {
            setError('Usuario o contraseña incorrectos')
        }
    }

    function logout() {
        localStorage.removeItem('token')
        setToken(null)
    }

    return {
        isAuthenticated: token !== null,
        login,
        logout,
        error,
    }
}