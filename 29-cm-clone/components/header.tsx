import { User, Heart, ShoppingBag, Lock, Search } from "lucide-react"
import { navMenus } from "@/lib/data"

function Logo() {
  return (
    <span className="font-mono text-2xl font-semibold tracking-[0.15em] text-foreground">
      29CM
    </span>
  )
}

const utilityItems = [
  { label: "MY PAGE", icon: User },
  { label: "MY LIKE", icon: Heart },
  { label: "SHOPPING BAG", icon: ShoppingBag },
  { label: "LOGIN", icon: Lock },
]

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <div className="mx-auto flex h-[132px] max-w-[1680px] flex-col justify-between px-8 pt-5 pb-3">
        {/* Top row: logo placeholder space + title + utilities */}
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-12">
            <Logo />
            <h1 className="text-[34px] font-extrabold leading-none tracking-tight text-foreground">
              Special-Order&nbsp;&nbsp;Showcase&nbsp;&nbsp;PT&nbsp;&nbsp;29Magazine
            </h1>
          </div>

          <div className="flex items-center gap-7">
            <nav className="flex items-center gap-6">
              {utilityItems.map(({ label, icon: Icon }) => (
                <button
                  key={label}
                  className="flex items-center gap-1.5 text-[13px] font-medium text-foreground transition-opacity hover:opacity-60"
                >
                  <Icon className="size-[18px]" strokeWidth={1.5} />
                  <span className="hidden xl:inline">{label}</span>
                </button>
              ))}
            </nav>
            <button
              aria-label="검색"
              className="text-foreground transition-opacity hover:opacity-60"
            >
              <Search className="size-6" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        {/* Bottom row: category navigation */}
        <nav className="flex items-center gap-6 overflow-x-auto">
          {navMenus.map((menu) => (
            <a
              key={menu}
              href="#"
              className="whitespace-nowrap text-[15px] font-bold tracking-tight text-foreground transition-opacity hover:opacity-60"
            >
              {menu}
            </a>
          ))}
          <span className="mx-1 h-4 w-px bg-border" aria-hidden="true" />
          <a href="#" className="whitespace-nowrap text-[15px] font-medium italic text-foreground/80 hover:opacity-60">
            Event
          </a>
          <a href="#" className="whitespace-nowrap text-[15px] font-medium italic text-foreground/80 hover:opacity-60">
            Lookbook
          </a>
        </nav>
      </div>
    </header>
  )
}
