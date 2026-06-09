import Image from "next/image"
import type { Editorial } from "@/lib/data"

export function BrandShowcase({ items }: { items: Editorial[] }) {
  return (
    <div className="grid grid-cols-2 gap-px bg-border">
      {items.map((item) => (
        <a
          key={item.id}
          href="#"
          className="group relative block aspect-[3/4] overflow-hidden bg-background"
        >
          <Image
            src={item.image || "/placeholder.svg"}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/50 to-transparent p-6 text-white">
            <p className="text-sm font-medium opacity-90">{item.subtitle}</p>
            <h3 className="mt-1 text-3xl font-extrabold tracking-tight text-balance">
              {item.title}
            </h3>
          </div>
        </a>
      ))}
    </div>
  )
}
