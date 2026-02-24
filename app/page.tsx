"use client"

import { useState, useMemo } from "react"
import { links } from "@/lib/links"
import { ProxHeader } from "@/components/prox-header"
import { CategorySection } from "@/components/category-section"

const CATEGORY_ORDER = ["Proxies", "Education", "Games", "Other"]

export default function Page() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredLinks = useMemo(() => {
    if (!searchQuery.trim()) return links
    const q = searchQuery.toLowerCase()
    return links.filter(
      (link) =>
        link.label.toLowerCase().includes(q) ||
        link.url.toLowerCase().includes(q) ||
        link.category.toLowerCase().includes(q)
    )
  }, [searchQuery])

  const grouped = useMemo(() => {
    const map = new Map<string, typeof links>()
    for (const link of filteredLinks) {
      const existing = map.get(link.category) ?? []
      existing.push(link)
      map.set(link.category, existing)
    }
    return CATEGORY_ORDER.filter((cat) => map.has(cat)).map((cat) => ({
      category: cat,
      links: map.get(cat)!,
    }))
  }, [filteredLinks])

  return (
    <main className="min-h-screen bg-background px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <ProxHeader
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          totalLinks={links.length}
        />

        {grouped.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-8 w-8 text-muted-foreground"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </div>
            <p className="text-sm text-muted-foreground">
              {"No links found for \""}{searchQuery}{"\""}
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-10">
            {grouped.map(({ category, links: catLinks }) => (
              <CategorySection
                key={category}
                category={category}
                links={catLinks}
              />
            ))}
          </div>
        )}

        <footer className="mt-16 border-t border-border pt-6 text-center">
          <p className="text-xs text-muted-foreground">
            Prox Loader &middot; {links.length} links loaded
          </p>
        </footer>
      </div>
    </main>
  )
}
