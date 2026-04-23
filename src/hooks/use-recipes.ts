import { useState, useEffect } from 'react'
import type { Receta } from '../types/recipe'

export function useRecipes(isAuthenticated: boolean) {
    const [recetas, setRecetas] = useState<Receta[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    useEffect(() => {
        if (!isAuthenticated) return

        setLoading(true)

        fetch('https://microservicio-de-recetas-production.up.railway.app/recetas')
            .then(res => res.json())
            .then(data => setRecetas(data))
            .catch(() => setError('No se pudo conectar al backend'))
            .finally(() => setLoading(false))

    }, [isAuthenticated])

    return { recetas, loading, error }
}