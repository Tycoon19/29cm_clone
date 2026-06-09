"use client"

import { useState } from "react"
import Image from "next/image"

export function ProductGallery({ images, alt }: { images: string[]; alt: string }) {
  const [active, setActive] = useState(0)

  return (
    <div className="flex flex-col gap-4">
      <div className="relative aspect-square w-full overflow-hidden bg-muted">
        <Image
          src={images[active] || "/placeholder.svg"}
          alt={alt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
          priority
        />
      </div>
      {images.length > 1 ? (
        <div className="flex gap-3">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`이미지 ${i + 1} 보기`}
              className={`relative size-20 overflow-hidden bg-muted transition-opacity ${
                active === i ? "ring-2 ring-foreground" : "opacity-70 hover:opacity-100"
              }`}
            >
              <Image src={img || "/placeholder.svg"} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
