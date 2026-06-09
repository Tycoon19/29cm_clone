"use client"

import { useState } from "react"
import { Heart, ChevronDown, Download } from "lucide-react"
import type { ProductDetail } from "@/lib/data"

function formatPrice(price: number) {
  return price.toLocaleString("ko-KR")
}

function Stars({ rating }: { rating: number }) {
  return (
    <span className="inline-flex items-center" aria-label={`별점 ${rating}점`}>
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i + 1 <= Math.round(rating)
        return (
          <svg
            key={i}
            viewBox="0 0 20 20"
            className={`size-4 ${filled ? "fill-foreground" : "fill-muted-foreground/30"}`}
            aria-hidden="true"
          >
            <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.2 1 5.9L10 15.9 4.8 17.7l1-5.9L1.5 7.7l5.9-.9L10 1.5z" />
          </svg>
        )
      })}
    </span>
  )
}

export function ProductInfo({ product }: { product: ProductDetail }) {
  const [liked, setLiked] = useState(false)
  const [sizeOpen, setSizeOpen] = useState(false)
  const [size, setSize] = useState<string | null>(null)

  return (
    <div className="flex flex-col">
      {/* top thick divider */}
      <div className="h-0.5 w-full bg-foreground" />

      <div className="flex items-start justify-between pt-7">
        <h1 className="text-pretty text-[26px] font-bold leading-snug tracking-tight text-foreground">
          {product.name}
        </h1>
        <button
          aria-label="좋아요"
          onClick={() => setLiked((v) => !v)}
          className="shrink-0 pl-4 pt-1 text-foreground transition-colors"
        >
          <Heart
            className={`size-7 ${liked ? "fill-[#ff4800] text-[#ff4800]" : ""}`}
            strokeWidth={1.5}
          />
        </button>
      </div>

      {/* rating */}
      <div className="mt-4 flex items-center gap-3">
        <Stars rating={product.rating} />
        <a href="#reviews" className="text-[13px] font-medium text-muted-foreground underline underline-offset-2">
          {product.reviewCount}개 리뷰 보기
        </a>
      </div>

      {/* price */}
      <div className="mt-6 flex items-center justify-between">
        <div>
          <p className="text-[15px] text-muted-foreground line-through">
            {formatPrice(product.originalPrice)}원
          </p>
          <p className="mt-1 flex items-baseline gap-2">
            {product.discount ? (
              <span className="text-[26px] font-bold text-[#ff4800]">{product.discount}%</span>
            ) : null}
            <span className="text-[26px] font-bold text-foreground">{formatPrice(product.price)}원</span>
          </p>
        </div>
        <button className="flex items-center gap-1 self-start rounded-sm bg-neutral-900 px-3 py-2 text-[13px] font-semibold text-white">
          <Download className="size-4" strokeWidth={2} />
          쿠폰받기
        </button>
      </div>

      {/* benefit box */}
      <div className="mt-5 rounded-md bg-muted px-4 py-4">
        <p className="flex items-center gap-2">
          <span className="text-[18px] font-bold text-[#ff4800]">{product.discount ?? 0}%</span>
          <span className="text-[18px] font-bold text-foreground">{formatPrice(product.price)}원</span>
          <span className="rounded-sm bg-[#ff4800] px-1.5 py-0.5 text-[11px] font-semibold text-white">첫 구매가</span>
        </p>
        <p className="mt-2 text-[12px] text-muted-foreground">⏱ 2일 남음</p>
      </div>

      {/* points / delivery */}
      <dl className="mt-6 flex flex-col gap-3 text-[13px]">
        <div className="flex gap-8">
          <dt className="w-20 shrink-0 font-bold text-foreground">구매 적립금</dt>
          <dd className="text-muted-foreground">
            최대 <span className="font-semibold text-foreground">730원</span> (Newbie 1.5% 적립)
          </dd>
        </div>
        <div className="flex gap-8">
          <dt className="w-20 shrink-0 font-bold text-foreground">배송비</dt>
          <dd className="text-muted-foreground">
            <span className="font-semibold text-foreground">무료배송</span>
            <br />
            제주/도서산간 3,000원 추가
          </dd>
        </div>
      </dl>

      {/* size dropdown */}
      <div className="relative mt-7">
        <button
          onClick={() => setSizeOpen((v) => !v)}
          className="flex w-full items-center justify-between rounded-md border border-border px-4 py-4 text-left text-[15px] text-foreground"
          aria-expanded={sizeOpen}
        >
          <span className={size ? "text-foreground" : "text-muted-foreground"}>{size ?? "사이즈"}</span>
          <ChevronDown className={`size-5 text-muted-foreground transition-transform ${sizeOpen ? "rotate-180" : ""}`} />
        </button>
        {sizeOpen ? (
          <ul className="absolute z-10 mt-1 w-full overflow-hidden rounded-md border border-border bg-background shadow-lg">
            {product.sizeOptions.map((opt) => (
              <li key={opt}>
                <button
                  onClick={() => {
                    setSize(opt)
                    setSizeOpen(false)
                  }}
                  className="block w-full px-4 py-3 text-left text-[14px] text-foreground hover:bg-muted"
                >
                  {opt}
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      {/* action buttons */}
      <div className="mt-5 flex gap-3">
        <button className="flex-1 rounded-md border border-foreground py-4 text-[15px] font-bold text-foreground transition-colors hover:bg-muted">
          장바구니 담기
        </button>
        <button className="flex-1 rounded-md bg-neutral-900 py-4 text-[15px] font-bold text-white transition-opacity hover:opacity-90">
          바로 구매하기
        </button>
      </div>
    </div>
  )
}
