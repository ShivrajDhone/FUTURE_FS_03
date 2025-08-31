type Product = {
  id: string,
  name: string,
  price: number,
  image: string
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="border rounded-lg p-4 bg-white shadow hover:shadow-lg transition">
      <img src={product.image} alt={product.name} className="w-full h-52 object-contain mb-2" />
      <h2 className="font-semibold text-lg">{product.name}</h2>
      <p className="text-green-600 font-bold mt-2">${product.price}</p>
      <button className="mt-3 w-full bg-black text-white py-2 rounded hover:bg-gray-800">Add to Cart</button>
    </div>
  )
}
