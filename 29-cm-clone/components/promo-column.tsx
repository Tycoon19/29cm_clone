import Image from "next/image"
import type { PromoBanner } from "@/lib/data"

function PromoCard({ banner }: { banner: PromoBanner }) {
  const tone = banner.textTone === "light" ? "text-white" : "text-neutral-900"
  return (
    <div
      className="relative aspect-[4/5] w-full overflow-hidden"
      style={{ backgroundColor: banner.bg }}
    >
      <Image
        src={banner.image || "/placeholder.svg"}
        alt={banner.label}
        fill
        sizes="(max-width: 1024px) 100vw, 33vw"
        className="object-cover"
      />
      <div className={`absolute inset-0 flex flex-col justify-end p-8 ${tone}`}>
        {banner.headline ? (
          <>
            <h3 className="text-3xl font-extrabold tracking-tight text-balance drop-shadow">
              {banner.headline}
            </h3>
            {banner.description ? (
              <p className="mt-2 text-base font-medium drop-shadow">
                {banner.description}
              </p>
            ) : null}
          </>
        ) : (
          <p className="text-xl font-bold tracking-tight drop-shadow">
            {banner.label}
          </p>
        )}
      </div>
    </div>
  )
}

export function PromoColumn({ banners }: { banners: PromoBanner[] }) {
  return (
    <div className="flex flex-col gap-px bg-border">
      {banners.map((banner) => (
        <PromoCard key={banner.id} banner={banner} />
      ))}
    </div>
  )
}
