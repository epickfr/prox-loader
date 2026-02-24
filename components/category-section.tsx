import { LinkCard } from "@/components/link-card"
import type { LinkItem } from "@/lib/links"

const categoryIcons: Record<string, string> = {
  Proxies: "globe",
  Education: "book",
  Games: "gamepad",
  Other: "layers",
}

const categoryColors: Record<string, string> = {
  Proxies: "bg-primary/10 text-primary",
  Education: "bg-chart-1/10 text-chart-1",
  Games: "bg-chart-5/10 text-chart-5",
  Other: "bg-muted-foreground/10 text-muted-foreground",
}

export function CategorySection({
  category,
  links,
}: {
  category: string
  links: LinkItem[]
}) {
  return (
    <section>
      <div className="mb-4 flex items-center gap-3">
        <span
          className={`inline-flex items-center rounded-lg px-3 py-1 text-xs font-semibold uppercase tracking-wider ${categoryColors[category] ?? "bg-muted text-muted-foreground"}`}
        >
          {category}
        </span>
        <span className="text-xs text-muted-foreground">
          {links.length} {links.length === 1 ? "link" : "links"}
        </span>
        <div className="h-px flex-1 bg-border" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((link, index) => (
          <LinkCard key={`${link.url}-${index}`} link={link} />
        ))}
      </div>
    </section>
  )
}
