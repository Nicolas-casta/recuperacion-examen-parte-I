import type { Receta } from '../types/recipe'

interface Props {
    receta: Receta
    onClose: () => void
}

export function RecipeDetail({ receta, onClose }: Props) {
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
            <div className="bg-white rounded-2xl p-6 w-80">

                <div className="flex justify-between items-center mb-4">
                    <p className="text-xs text-gray-400">#{receta.id}</p>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-700">✕</button>
                </div>

                <h2 className="text-xl font-bold mb-3">{receta.nombre}</h2>

                <span className="text-sm bg-orange-100 text-orange-600 px-3 py-1 rounded-full">
                    {receta.categoria}
                </span>

            </div>
        </div>
    )
}