import type { Receta } from '../types/recipe'

interface Props {
    receta: Receta
    onClick: (receta: Receta) => void
}

export function RecipeCardNcd({ receta, onClick }: Props) {
    return (
        <div
            onClick={() => onClick(receta)}
            className="bg-white border rounded-xl p-4 cursor-pointer hover:shadow-md"
        >
            <p className="text-xs text-gray-400">#{receta.id}</p>
            <h3 className="font-semibold mt-1">{receta.nombre}</h3>
            <span className="inline-block mt-2 text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded-full">
                {receta.categoria}
            </span>
        </div>
    )
}