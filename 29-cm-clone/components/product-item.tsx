import Image from "next/image"
import Link from "next/link"
import { Heart } from "lucide-react"
import type { Product } from "@/lib/data"

function formatPrice(price: number) {
  return price.toLocaleString("ko-KR")
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-sm bg-muted px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground">
      {children}
    </span>
  )
}

export function ProductItem({ product }: { product: Product }) {
  return (
    <article className="flex items-start gap-4 py-4">
      <Link href={`/product/${product.id}`} className="relative shrink-0">
        <Image
          src={product.thumbnail || "/placeholder.svg"}
          alt={product.name}
          width={88}
          height={88}
          className="size-[88px] rounded-md bg-muted object-cover"
        />
        <span className="absolute bottom-1 left-1 rounded-sm bg-neutral-900 px-1.5 py-0.5 text-[10px] font-semibold text-white">
          이구위크
        </span>
      </Link>

      <Link
        href={`/product/${product.id}`}
        className="flex min-w-0 flex-1 flex-col gap-1"
      >
        <p className="text-[13px] font-bold text-foreground">{product.brand}</p>
        <p className="truncate text-[13px] text-muted-foreground">
          {product.name}
        </p>
        <p className="mt-0.5 flex items-baseline gap-1.5">
          {product.discount ? (
            <span className="text-[15px] font-bold text-[#ff4800]">
              {product.discount}%
            </span>
          ) : null}
          <span className="text-[15px] font-bold text-foreground">
            {formatPrice(product.price)}
          </span>
          <span className="text-[12px] text-muted-foreground">옵션비 별도</span>
        </p>
        <div className="mt-1 flex flex-wrap items-center gap-1">
          {product.coupon ? <Tag>쿠폰</Tag> : null}
          {product.freeShipping === true ? <Tag>무료배송</Tag> : null}
          {product.freeShipping === "conditional" ? (
            <Tag>조건부 무료배송</Tag>
          ) : null}
          {product.isNew ? <Tag>신상품</Tag> : null}
          {product.exclusive ? <Tag>단독</Tag> : null}
        </div>
      </Link>

      <button
        aria-label="좋아요"
        className="flex shrink-0 flex-col items-center gap-1 pt-1 text-muted-foreground transition-colors hover:text-foreground"
      >
        <Heart className="size-5" strokeWidth={1.5} />
        <span className="text-[12px]">{product.likes}</span>
      </button>
    </article>
  )
}
