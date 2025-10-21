type Product = {
    id: number
    title: string
    description?: string | null
    price: number | string
    stock?: number
    images?: string[] | null
}

export default function ProductCard({ product }: { product: Product }) {
    const { title, description, price, stock, images } = product
    const img = images?.[0] ?? null
    const desc = (description || '').slice(0, 110) + ((description?.length || 0) > 110 ? '…' : '')

    return (
        <article className="rounded-2xl border border-black bg-white overflow-hidden">
            {img ? (
                <img src={img} alt={title} className="h-40 w-full object-cover" loading="lazy" />
            ) : (
                <div className="h-40 w-full bg-slate-800 grid place-items-center text-slate-400 text-sm">Sin imagen</div>
            )}
            <div className="p-4">
                <h3 className="text-black font-semibold text-sm mb-1">{title}</h3>
                <p className="text-slate-400 text-sm mb-3">{desc}</p>
                <div className="flex items-center justify-between text-sm">
                    <span className="text-green-400 font-medium">${price}</span>
                    <span className="text-black">Stock: {stock ?? 0}</span>
                </div>
            </div>
        </article>
    )
}
