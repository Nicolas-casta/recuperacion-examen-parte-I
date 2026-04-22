const CATEGORIAS = ['Todas', 'Plato Fuerte', 'Sopa', 'Desayuno', 'Postre', 'Bebida']

interface Props {
    activa: string
    onChange: (cat: string) => void
}

export function TagFilter({ activa, onChange }: Props) {
    return (
        <div className="flex gap-2 flex-wrap">
            {CATEGORIAS.map(cat => (
                <button
                    key={cat}
                    onClick={() => onChange(cat)}
                    className={`text-sm px-4 py-1 rounded-full border ${activa === cat
                            ? 'bg-orange-500 text-white border-orange-500'
                            : 'bg-white text-gray-600 border-gray-300'
                        }`}
                >
                    {cat}
                </button>
            ))}
        </div>
    )
}