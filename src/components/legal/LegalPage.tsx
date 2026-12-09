import { PageHero } from "@/components/ui/PageHero";
import type { LegalDoc } from "@/content/legal";

/** Shared layout for the Privacy Policy and Terms of Use pages. */
export function LegalPage({ doc, crumb }: { doc: LegalDoc; crumb: string }) {
  return (
    <>
      <PageHero
        headline={doc.headline}
        subhead={doc.subhead}
        image="/images/atm2.jpg"
        cta={false}
        crumb={crumb}
      />
      <section className="bg-white py-14 text-[#07141c] md:py-24">
        <div className="section-pad page-width max-w-3xl">
          <p className="text-sm text-[#07141c]/60">Last updated: {doc.updated}</p>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-[#07141c]/80 md:text-lg">
            {doc.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>

          {doc.sections.map((section, index) => (
            <div key={section.title} className="mt-10 md:mt-12">
              <h2 className="text-xl font-medium tracking-[-0.02em] md:text-2xl">
                {index + 1}. {section.title}
              </h2>
              {section.paragraphs?.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 48)}
                  className="mt-4 text-base leading-relaxed text-[#07141c]/80"
                >
                  {paragraph}
                </p>
              ))}
              {section.bullets ? (
                <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-[#07141c]/80">
                  {section.bullets.map((bullet) => (
                    <li key={bullet.slice(0, 48)}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
