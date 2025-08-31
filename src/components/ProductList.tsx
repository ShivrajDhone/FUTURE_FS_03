import ProductCard from './ProductCard'
import { products } from '../lib/products'

export default function ProductList() {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-3 gap-8 px-10 py-10">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </section>
  )
}
