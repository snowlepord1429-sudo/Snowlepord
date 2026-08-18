"use client"

import { useMemo, useState } from "react"
import { Check, Copy, Download, Trash2, Undo2 } from "lucide-react"
import { getStats, transform, TRANSFORMS, type TransformGroup, type TransformId } from "@/lib/text-transforms"

const GROUP_ORDER: TransformGroup[] = ["Case", "Programming", "Cleanup", "Data", "Utility"]

export function CaseCraft() {
  const [text, setText] = useState("")
  const [history, setHistory] = useState<string[]>([])
  const [copied, setCopied] = useState(false)

  const stats = useMemo(() => getStats(text), [text])

  const grouped = useMemo(() => {
    return GROUP_ORDER.map((group) => ({
      group,
      items: TRANSFORMS.filter((t) => t.group === group),
    }))
  }, [])

  function handleTransform(id: TransformId) {
    setText((prev) => {
      const next = transform(id, prev)
      if (next !== prev) setHistory((h) => [...h, prev])
      return next
    })
  }

  function handleUndo() {
    setHistory((h) => {
      if (h.length === 0) return h
      const prev = h[h.length - 1]
      setText(prev)
      return h.slice(0, -1)
    })
  }

  function handleClear() {
    if (!text) return
    setHistory((h) => [...h, text])
    setText("")
  }

  async function handleCopy() {
    if (!text) return
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      // Clipboard unavailable; ignore silently.
    }
  }

  function handleDownload() {
    if (!text) return
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "casecraft.txt"
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <section aria-label="Text formatter" className="w-full">
      {/* Stats */}
      <dl className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Characters", value: stats.characters },
          { label: "Words", value: stats.words },
          { label: "Lines", value: stats.lines },
          { label: "Read time", value: stats.readTime },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-border bg-card p-3 text-center">
            <dt className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{stat.label}</dt>
            <dd className="mt-1 font-mono text-xl font-bold tabular-nums text-primary">{stat.value}</dd>
          </div>
        ))}
      </dl>

      {/* Editor */}
      <div className="relative mb-6">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={9}
          spellCheck={false}
          aria-label="Text to format"
          placeholder="Type or paste your text here…"
          className="w-full resize-y rounded-xl border border-border bg-card p-4 pt-24 font-mono text-sm leading-relaxed text-card-foreground shadow-sm outline-none transition-shadow placeholder:text-muted-foreground focus:ring-2 focus:ring-ring sm:pt-4"
        />
        <div className="absolute right-3 top-3 flex flex-wrap justify-end gap-2">
          <button
            type="button"
            onClick={handleUndo}
            disabled={history.length === 0}
            title="Undo last transform"
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1.5 font-mono text-xs font-semibold text-foreground transition-colors hover:bg-accent hover:text-accent-foreground disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Undo2 className="h-3.5 w-3.5" />
            Undo
          </button>
          <button
            type="button"
            onClick={handleClear}
            disabled={!text}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1.5 font-mono text-xs font-semibold text-foreground transition-colors hover:bg-accent hover:text-accent-foreground disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear
          </button>
          <button
            type="button"
            onClick={handleDownload}
            disabled={!text}
            title="Download as .txt"
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1.5 font-mono text-xs font-semibold text-foreground transition-colors hover:bg-accent hover:text-accent-foreground disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Download className="h-3.5 w-3.5" />
            Save
          </button>
          <button
            type="button"
            onClick={handleCopy}
            disabled={!text}
            className="inline-flex items-center gap-1.5 rounded-md bg-primary px-2.5 py-1.5 font-mono text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>

      {/* Transform groups */}
      <div className="space-y-5">
        {grouped.map(({ group, items }) => (
          <div key={group}>
            <h2 className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
              {group}
            </h2>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
              {items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  title={item.description}
                  onClick={() => handleTransform(item.id)}
                  className="rounded-lg border border-border bg-card px-3 py-2.5 font-mono text-xs font-semibold text-card-foreground shadow-sm transition-colors hover:border-primary hover:text-primary"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

I want to improve my existing CaseCraft website.

Do NOT redesign or remove my existing tools.

Create separate SEO-friendly pages/routes for each existing tool:

1. Uppercase Converter
2. Lowercase Converter
3. Title Case Converter
4. camelCase Converter
5. PascalCase Converter
6. snake_case Converter
7. kebab-case Converter
8. JSON Formatter
9. JSON Minifier
10. Base64 Encoder
11. Base64 Decoder
12. URL Encoder
13. URL Decoder
14. Text Counter
15. Remove Duplicate Lines

Each tool should have its own URL, for example:
 /json-formatter
 /json-minifier
 /base64-encoder
 /camelcase-converter

Reuse the existing CaseCraft functionality. Do not create duplicate converter logic.

For each page:
- Keep the existing CaseCraft design
- Put the working tool at the top
- Add a clear H1
- Add a short explanation
- Add examples
- Add an FAQ section
- Add links to related CaseCraft tools
- Add SEO-friendly title and meta description
- Make every page mobile-friendly
- Make sure all routes work correctly when deployed on Vercel

Keep the existing homepage unchanged except for adding links to these new tool pages.

Before making changes, inspect the existing project and use the current components and functionality wherever possible.