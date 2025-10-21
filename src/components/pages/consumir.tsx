import { useEffect, useMemo, useState } from 'react'
import Card from '../ui/Card'

const PAGE_SIZE = 10
const URL = 'https://dummyjson.com/products?limit=25'

type Product = {
    id: number
    title: string
    description?: string | null
    price: number | string
    stock?: number
    images?: string[] | null
}

type ApiResponse = { products: Product[] }

export default function Products() {
    const [error, setError] = useState<string | null>(null)
    const [products, setProducts] = useState<Product[]>([])
    const [page, setPage] = useState<number>(1)

    useEffect(() => {
        let alive = true
        fetch(URL)
        .then(r => {
            if (!r.ok) throw new Error(`HTTP ${r.status}`)
            return r.json()
        })
        .then((data: ApiResponse) => {
            if (!alive) return
            setProducts(Array.isArray(data?.products) ? data.products : [])
            setPage(1)
        })
        .catch(err => alive && setError(err.message ?? 'Error al cargar'))
        return () => { alive = false }
    }, [])

    const current = useMemo<Product[]>(() => {
        const start = (page - 1) * PAGE_SIZE
        return products.slice(start, start + PAGE_SIZE)
    }, [products, page])

    if (error)   return <p className="py-6 text-red-300">Error: {error}</p>

    return (
        <div className="py-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {current.map((p) => <Card key={p.id} product={p} />)}
            </div>
        </div>
    )
}
