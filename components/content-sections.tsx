export const FAQ_ITEMS = [
  {
    question: "Is my text data stored or sent to any server?",
    answer:
      "No. All text processing runs 100% locally inside your browser using client-side JavaScript. Nothing you type ever leaves your device.",
  },
  {
    question: "How do I convert text to URL slug format?",
    answer:
      "Paste your string into the input box and click the 'url-slug' button to generate a clean, hyphenated lowercase string ready for use in a URL.",
  },
  {
    question: "What is the difference between camelCase and PascalCase?",
    answer:
      "camelCase keeps the first word lowercase (e.g. myVariableName), while PascalCase capitalizes every word including the first (e.g. MyVariableName). Both remove spaces between words.",
  },
  {
    question: "Can I convert between naming conventions?",
    answer:
      "Yes. The converter intelligently detects word boundaries, so you can take a snake_case string and turn it straight into camelCase, kebab-case, or Title Case without re-typing anything.",
  },
]

export function AboutSection() {
  return (
    <section
      id="about"
      className="mt-14 space-y-4 border-t border-border pt-8 text-sm leading-relaxed text-muted-foreground"
    >
      <h2 className="text-xl font-bold text-foreground">Why use CaseCraft online text formatter?</h2>
      <p>
        Formatting text manually across naming conventions like <strong className="text-foreground">camelCase</strong>,{" "}
        <strong className="text-foreground">snake_case</strong>, and <strong className="text-foreground">kebab-case</strong>{" "}
        can slow down programming workflows, database management, and technical documentation. CaseCraft processes every
        character locally in real time, so your sensitive credentials, API keys, and private copy are never uploaded to
        an external server.
      </p>
      <p>
        Whether you are generating URL slugs for SEO, converting variable names between languages, or stripping unwanted
        double whitespace and blank lines from copied PDF text, this utility is streamlined for one-click operations with
        a live word, character, and reading-time counter.
      </p>
    </section>
  )
}

export function FaqSection() {
  return (
    <section id="faq" className="mt-10 space-y-3 border-t border-border pt-8">
      <h2 className="mb-4 text-xl font-bold text-foreground">Frequently asked questions</h2>
      {FAQ_ITEMS.map((item) => (
        <details
          key={item.question}
          className="group rounded-lg border border-border bg-card p-4 [&_summary::-webkit-details-marker]:hidden"
        >
          <summary className="flex cursor-pointer items-center justify-between font-semibold text-card-foreground">
            {item.question}
            <span className="ml-4 text-muted-foreground transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
        </details>
      ))}
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-6 text-xs text-muted-foreground">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 sm:flex-row">
        <div>© 2026 CaseCraft. Client-side utility.</div>
        <div className="flex gap-4">
          <a href="#about" className="transition-colors hover:text-foreground">
            Privacy
          </a>
          <a href="#about" className="transition-colors hover:text-foreground">
            Terms
          </a>
          <a href="#about" className="transition-colors hover:text-foreground">
            Contact
          </a>
        </div>
      </div>
    </footer>
  )
}
