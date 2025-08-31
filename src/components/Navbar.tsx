import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="bg-white border-b shadow flex p-4 justify-between">
      <Link href="/">Nike Shoes</Link>
      <div>
        <Link href="/products" className="mr-4">Products</Link>
        <Link href="/cart">Cart</Link>
      </div>
    </nav>
  )
}
