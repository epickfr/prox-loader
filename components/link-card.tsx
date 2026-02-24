"use client"

import { ExternalLink } from "lucide-react"
import type { LinkItem } from "@/lib/links"

export function LinkCard({ link }: { link: LinkItem }) {
  const domain = new URL(link.url).hostname

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-all duration-200 hover:border-primary/50 hover:bg-secondary hover:shadow-[0_0_20px_rgba(0,200,150,0.05)]"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary">
        <img
          src={`https://www.google.com/s2/favicons?domain=${domain}&sz=32`}
          alt=""
          width={20}
          height={20}
          className="rounded-sm"
          onError={(e) => {
            e.currentTarget.style.display = "none"
            e.currentTarget.nextElementSibling?.classList.remove("hidden")
          }}
        />
        <span className="hidden text-sm font-bold text-muted-foreground">
          {link.label.charAt(0).toUpperCase()}
        </span>
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-foreground group-hover:text-primary transition-colors">
          {link.label}
        </p>
        <p className="truncate text-xs text-muted-foreground">{domain}</p>
      </div>
      <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
    </a>
  )
}
