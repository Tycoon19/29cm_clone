import Image from "next/image"
import type { Review } from "@/lib/data"

function Stars({ rating }: { rating: number }) {
  return (
    <span className="inline-flex items-center" aria-label={`별점 ${rating}점`}>
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i + 1 <= Math.round(rating)
        return (
          <svg
            key={i}
            viewBox="0 0 20 20"
            className={`size-3.5 ${filled ? "fill-foreground" : "fill-muted-foreground/30"}`}
            aria-hidden="true"
          >
            <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.2 1 5.9L10 15.9 4.8 17.7l1-5.9L1.5 7.7l5.9-.9L10 1.5z" />
          </svg>
        )
      })}
    </span>
  )
}

export function ReviewSection({
  reviews,
  rating,
}: {
  reviews: Review[]
  rating: number
}) {
  const galleryImages = reviews.filter((r) => r.image)

  return (
    <section id="reviews" className="scroll-mt-40">
      <div className="flex items-center gap-3">
        <h2 className="text-[22px] font-bold text-foreground">리뷰({reviews.length})</h2>
        <Stars rating={rating} />
      </div>

      {/* photo gallery */}
      {galleryImages.length > 0 ? (
        <div className="mt-6 flex gap-3">
          {galleryImages.map((r) => (
            <div key={r.id} className="relative size-40 overflow-hidden bg-muted">
              <Image src={r.image as string} alt="리뷰 사진" fill className="object-cover" />
            </div>
          ))}
        </div>
      ) : null}

      <div className="mt-6 flex items-center justify-end border-b border-foreground pb-3">
        <button className="text-[13px] font-medium text-foreground">추천순 ↕</button>
      </div>

      <ul>
        {reviews.map((r) => (
          <li key={r.id} className="border-b border-border py-7">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <Stars rating={r.rating} />
                  <span className="text-[13px] font-medium text-foreground">{r.author}</span>
                </div>
                <p className="mt-2 whitespace-pre-line text-[12px] leading-relaxed text-muted-foreground">
                  옵션 : {r.option}
                </p>
                <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-foreground">{r.body}</p>
              </div>
              <div className="flex shrink-0 items-start gap-4 pl-6">
                <span className="text-[12px] text-muted-foreground">{r.date}</span>
                {r.image ? (
                  <div className="relative size-14 overflow-hidden bg-muted">
                    <Image src={r.image} alt="리뷰 썸네일" fill className="object-cover" />
                  </div>
                ) : null}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
