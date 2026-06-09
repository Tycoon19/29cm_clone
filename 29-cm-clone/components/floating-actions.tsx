"use client"

import { Share2, ChevronUp, ChevronDown } from "lucide-react"

export function FloatingActions() {
  const scrollTo = (dir: "up" | "down") => {
    window.scrollBy({ top: dir === "up" ? -600 : 600, behavior: "smooth" })
  }

  return (
    <div className="fixed bottom-10 right-6 z-40 flex flex-col items-center gap-3">
      <button
        aria-label="공유하기"
        className="flex size-11 items-center justify-center rounded-full bg-neutral-900 text-white shadow-md transition-opacity hover:opacity-90"
      >
        <Share2 className="size-5" strokeWidth={1.75} />
      </button>
      <div className="flex flex-col overflow-hidden rounded-full border border-border bg-background shadow-md">
        <button
          aria-label="위로 이동"
          onClick={() => scrollTo("up")}
          className="flex size-11 items-center justify-center text-foreground transition-colors hover:bg-muted"
        >
          <ChevronUp className="size-5" />
        </button>
        <span className="mx-auto h-px w-6 bg-border" aria-hidden="true" />
        <button
          aria-label="아래로 이동"
          onClick={() => scrollTo("down")}
          className="flex size-11 items-center justify-center text-foreground transition-colors hover:bg-muted"
        >
          <ChevronDown className="size-5" />
        </button>
      </div>
    </div>
  )
}
