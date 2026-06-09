import { Header } from "@/components/header"
import { PromoColumn } from "@/components/promo-column"
import { BrandShowcase } from "@/components/brand-showcase"
import { EditorialCard } from "@/components/editorial-card"
import { promoBanners, showcaseEditorials, editorials } from "@/lib/data"

export default function Page() {
  // Distribute editorials across two right-hand columns (masonry-like)
  const leftColumn = editorials.filter((_, i) => i % 2 === 0)
  const rightColumn = editorials.filter((_, i) => i % 2 === 1)

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-[1680px] px-8 py-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          {/* Left: tall vertical promotional column */}
          <PromoColumn banners={promoBanners} />

          {/* Right: brand showcase + 2-column editorial / product grid */}
          <div className="flex flex-col gap-8">
            <BrandShowcase items={showcaseEditorials} />

            <div className="grid grid-cols-1 gap-x-8 md:grid-cols-2">
              <div className="flex flex-col gap-8">
                {leftColumn.map((editorial) => (
                  <EditorialCard key={editorial.id} editorial={editorial} />
                ))}
              </div>
              <div className="flex flex-col gap-8">
                {rightColumn.map((editorial) => (
                  <EditorialCard key={editorial.id} editorial={editorial} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
