import type { Product } from "@/lib/data"
import { ProductItem } from "./product-item"

export function ProductList({ products }: { products: Product[] }) {
  return (
    <div className="flex flex-col divide-y divide-border">
      {products.map((product) => (
        <ProductItem key={product.id} product={product} />
      ))}
    </div>
  )
}
