import { ThemeToggle } from "@/components/theme-toggle"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <a href="#top" className="flex items-center gap-2">
          <span className="font-mono text-xl font-bold tracking-tight text-foreground">
            case<span className="text-primary">Craft</span>
          </span>
          <span className="rounded bg-primary/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-primary">
            tool
          </span>
        </a>
        <nav className="flex items-center gap-4 text-sm font-medium">
          <a href="#about" className="hidden text-muted-foreground transition-colors hover:text-foreground sm:inline">
            About
          </a>
          <a href="#faq" className="hidden text-muted-foreground transition-colors hover:text-foreground sm:inline">
            FAQ
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
