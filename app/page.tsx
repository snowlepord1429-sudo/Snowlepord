import { SiteHeader } from "@/components/site-header"
import { CaseCraft } from "@/components/case-craft"
import { AboutSection, FaqSection, FAQ_ITEMS, SiteFooter } from "@/components/content-sections"

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
}

export default function Page() {
  return (
    <div id="top" className="flex min-h-screen flex-col bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl flex-grow px-4 py-10">
        <div className="mb-8 text-center">
          <h1 className="text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Clean, convert &amp; format any text
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-pretty text-sm text-muted-foreground sm:text-base">
            Instant, private, in-browser text transformation for developers, copywriters, and content creators.
          </p>
        </div>
        <CaseCraft />
        <AboutSection />
        <FaqSection />
      </main>
      <SiteFooter />
    </div>
  )
}
