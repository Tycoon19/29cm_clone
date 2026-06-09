import Image from "next/image"
import type { Editorial } from "@/lib/data"
import { ProductList } from "./product-list"

export function EditorialCard({ editorial }: { editorial: Editorial }) {
  return (
    <section className="border-b border-border pb-8">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
        <Image
          src={editorial.image || "/placeholder.svg"}
          alt={editorial.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>
      <div className="pt-5">
        <h2 className="text-2xl font-extrabold tracking-tight text-foreground text-balance">
          {editorial.title}
        </h2>
        <p className="mt-2 text-[15px] text-muted-foreground">
          {editorial.subtitle}
        </p>
      </div>
      {editorial.products.length > 0 ? (
        <div className="mt-4 border-t border-border">
          <ProductList products={editorial.products} />
        </div>
      ) : null}
    </section>
  )
}
