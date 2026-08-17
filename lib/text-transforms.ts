export type TransformId =
  | "upper"
  | "lower"
  | "title"
  | "sentence"
  | "camel"
  | "pascal"
  | "snake"
  | "constant"
  | "kebab"
  | "slug"
  | "trimSpaces"
  | "removeLines"
  | "dedupeLines"
  | "sortLines"
  | "reverse"
  | "encodeURL"
  | "base64"
  | "jsonPretty"
  | "jsonMinify"
  | "htmlEscape"
  | "htmlUnescape"

export type TransformGroup = "Case" | "Programming" | "Cleanup" | "Data" | "Utility"

export interface TransformDef {
  id: TransformId
  label: string
  group: TransformGroup
  description: string
}

export const TRANSFORMS: TransformDef[] = [
  { id: "upper", label: "UPPERCASE", group: "Case", description: "Convert all characters to capitals" },
  { id: "lower", label: "lowercase", group: "Case", description: "Convert all characters to lowercase" },
  { id: "title", label: "Title Case", group: "Case", description: "Capitalize the first letter of each word" },
  { id: "sentence", label: "Sentence case", group: "Case", description: "Capitalize the first letter of each sentence" },
  { id: "camel", label: "camelCase", group: "Programming", description: "First word lower, rest capitalized, no spaces" },
  { id: "pascal", label: "PascalCase", group: "Programming", description: "Every word capitalized, no spaces" },
  { id: "snake", label: "snake_case", group: "Programming", description: "Lowercase words joined by underscores" },
  { id: "constant", label: "CONSTANT_CASE", group: "Programming", description: "Uppercase words joined by underscores" },
  { id: "kebab", label: "kebab-case", group: "Programming", description: "Lowercase words joined by hyphens" },
  { id: "slug", label: "url-slug", group: "Programming", description: "Clean hyphenated lowercase URL fragment" },
  { id: "trimSpaces", label: "Remove Extra Spaces", group: "Cleanup", description: "Collapse repeated spaces and trim ends" },
  { id: "removeLines", label: "Remove Empty Lines", group: "Cleanup", description: "Delete blank lines from the text" },
  { id: "dedupeLines", label: "Remove Duplicate Lines", group: "Cleanup", description: "Keep only the first occurrence of each line" },
  { id: "sortLines", label: "Sort Lines A→Z", group: "Cleanup", description: "Sort lines alphabetically, ascending" },
  { id: "jsonPretty", label: "JSON Prettify", group: "Data", description: "Parse and re-indent JSON with 2 spaces" },
  { id: "jsonMinify", label: "JSON Minify", group: "Data", description: "Parse and strip all whitespace from JSON" },
  { id: "base64", label: "Base64 Encode / Decode", group: "Data", description: "Toggle between plain text and Base64" },
  { id: "encodeURL", label: "URL Encode / Decode", group: "Data", description: "Toggle between encoded and decoded URI text" },
  { id: "htmlEscape", label: "HTML Escape", group: "Data", description: "Convert < > & \" ' to HTML entities" },
  { id: "htmlUnescape", label: "HTML Unescape", group: "Data", description: "Convert HTML entities back to characters" },
  { id: "reverse", label: "Reverse Text", group: "Utility", description: "Reverse the order of all characters" },
]

/** Split an arbitrary string into normalized word tokens. */
function tokenize(input: string): string[] {
  return (
    input
      // insert a space between camelCase / PascalCase boundaries
      .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
      .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
      // treat any non-alphanumeric run as a separator
      .split(/[^a-zA-Z0-9]+/)
      .filter(Boolean)
  )
}

export function transform(type: TransformId, input: string): string {
  if (!input) return input
  const t = input

  switch (type) {
    case "upper":
      return t.toUpperCase()
    case "lower":
      return t.toLowerCase()
    case "title":
      return t.toLowerCase().replace(/\b\w/g, (s) => s.toUpperCase())
    case "sentence":
      return t.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, (c) => c.toUpperCase())
    case "camel": {
      const words = tokenize(t)
      return words
        .map((w, i) => (i === 0 ? w.toLowerCase() : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()))
        .join("")
    }
    case "pascal": {
      const words = tokenize(t)
      return words.map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join("")
    }
    case "snake":
      return tokenize(t)
        .map((w) => w.toLowerCase())
        .join("_")
    case "constant":
      return tokenize(t)
        .map((w) => w.toUpperCase())
        .join("_")
    case "kebab":
    case "slug":
      return t
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
    case "trimSpaces":
      return t.replace(/[ \t]+/g, " ").trim()
    case "removeLines":
      return t
        .split("\n")
        .filter((line) => line.trim() !== "")
        .join("\n")
    case "dedupeLines": {
      const seen = new Set<string>()
      return t
        .split("\n")
        .filter((line) => {
          if (seen.has(line)) return false
          seen.add(line)
          return true
        })
        .join("\n")
    }
    case "sortLines":
      return t.split("\n").sort((a, b) => a.localeCompare(b)).join("\n")
    case "reverse":
      return [...t].reverse().join("")
    case "encodeURL":
      try {
        return t.includes("%") ? decodeURIComponent(t) : encodeURIComponent(t)
      } catch {
        return encodeURIComponent(t)
      }
    case "base64":
      return toggleBase64(t)
    case "jsonPretty":
      try {
        return JSON.stringify(JSON.parse(t), null, 2)
      } catch {
        return t
      }
    case "jsonMinify":
      try {
        return JSON.stringify(JSON.parse(t))
      } catch {
        return t
      }
    case "htmlEscape":
      return t
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;")
    case "htmlUnescape":
      return t
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&amp;/g, "&")
    default:
      return t
  }
}

/** Detect whether a string is valid Base64 and toggle encode/decode accordingly. */
function toggleBase64(input: string): string {
  const looksBase64 = /^[A-Za-z0-9+/\r\n]+={0,2}$/.test(input.trim()) && input.trim().length % 4 === 0
  try {
    if (looksBase64) {
      const decoded = decodeURIComponent(escape(atob(input.trim())))
      return decoded
    }
    return btoa(unescape(encodeURIComponent(input)))
  } catch {
    try {
      return btoa(unescape(encodeURIComponent(input)))
    } catch {
      return input
    }
  }
}

export interface TextStats {
  characters: number
  words: number
  lines: number
  readTime: string
}

export function getStats(value: string): TextStats {
  const words = value.trim() ? value.trim().split(/\s+/).length : 0
  const minutes = words / 200
  let readTime = "0s"
  if (words > 0) {
    readTime = minutes < 1 ? `${Math.ceil(minutes * 60)}s` : `${Math.ceil(minutes)}m`
  }
  return {
    characters: value.length,
    words,
    lines: value ? value.split(/\r\n|\r|\n/).length : 0,
    readTime,
  }
}
