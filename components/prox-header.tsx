"use client"

import { Search } from "lucide-react"

export function ProxHeader({
  searchQuery,
  onSearchChange,
  totalLinks,
}: {
  searchQuery: string
  onSearchChange: (value: string) => void
  totalLinks: number
}) {
  return (
    <header className="mb-12">
      <div className="flex flex-col items-center text-center">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-6 w-6 text-primary-foreground"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Prox Loader
          </h1>
        </div>
        <p className="mb-8 max-w-md text-sm text-muted-foreground leading-relaxed">
          {totalLinks} curated links across multiple categories. Click any card
          to launch.
        </p>
        <div className="relative w-full max-w-md">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search links..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full rounded-xl border border-border bg-card py-3 pl-11 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
          />
        </div>
      </div>
    </header>
  )
}
