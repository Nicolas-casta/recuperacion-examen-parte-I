import { useState } from 'react'
import { STUDENT } from '../student'

interface Props {
    login: (creds: { username: string; password: string }) => void
    error: string | null
}
export function LoginForm({ login, error }: Props) {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        login({ username, password })
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-8 rounded-xl shadow w-80">

                <h1 className="text-2xl font-bold text-center mb-6">PantryScope</h1>

                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                    <input
                        className="border rounded px-3 py-2 text-sm"
                        placeholder="Usuario"
                        value={username}
                        onChange={e => setUsername(e.target.value)}
                    />
                    <input
                        className="border rounded px-3 py-2 text-sm"
                        type="password"
                        placeholder="Contraseña"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                    />

                    {error && <p className="text-red-500 text-sm">{error}</p>}

                    <button
                        type="submit"
                        className="bg-orange-500 text-white py-2 rounded font-medium hover:bg-orange-600"
                    >
                        Entrar
                    </button>
                </form>

                <p className="text-center text-xs text-gray-400 mt-4">
                    Hecho por {STUDENT.fullName}
                </p>

            </div>
        </div>
    )
}