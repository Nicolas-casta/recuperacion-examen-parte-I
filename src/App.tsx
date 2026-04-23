import { useState } from 'react'
import { useAuthNcd } from './hooks/use-auth'
import { useRecipes } from './hooks/use-recipes'
import { LoginForm } from './components/LoginForm'
import { RecipeCardNcd } from './components/RecipeCardNcd'
import { TagFilter } from './components/TagFilter'
import { RecipeDetail } from './components/RecipeDetail'
import { STUDENT } from './student'
import type { Receta } from './types/recipe'

export default function App() {
  const { isAuthenticated, login, logout, error: authError } = useAuthNcd()
  const { recetas, loading, error } = useRecipes(isAuthenticated)
  const [categoriaActiva, setCategoriaActiva] = useState('Todas')
  const [seleccionada, setSeleccionada] = useState<Receta | null>(null)

  if (!isAuthenticated) return <LoginForm login={login} error={authError} />

  const filtradas = categoriaActiva === 'Todas'
    ? recetas
    : recetas.filter(r => r.categoria === categoriaActiva)

  return (
    <div className="min-h-screen bg-gray-100">

      <header className="bg-white border-b px-6 py-4 flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold">PantryScope</h1>
          <p className="text-xs text-gray-400">Hecho por {STUDENT.fullName}</p>
        </div>
        <button onClick={logout} className="text-sm text-gray-500 hover:text-red-500">
          Cerrar sesión
        </button>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6">

        <TagFilter activa={categoriaActiva} onChange={setCategoriaActiva} />

        {loading && <p className="text-center text-gray-400 mt-10">Cargando...</p>}
        {error && <p className="text-center text-red-500 mt-10">{error}</p>}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          {filtradas.map(r => (
            <RecipeCardNcd key={r.id} receta={r} onClick={setSeleccionada} />
          ))}
        </div>

      </main>

      {seleccionada && (
        <RecipeDetail receta={seleccionada} onClose={() => setSeleccionada(null)} />
      )}

    </div>
  )
}