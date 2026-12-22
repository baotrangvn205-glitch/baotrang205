import Work from "@/components/Work";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import Timeline from "@/components/Timeline";
import Contact from "@/components/Contact";

const CV_HREF = "/cv/Nguyen-Thi-Bao-Trang-CV.pdf";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <>
      <Header locale={locale} nav={t.nav} brand={t.hero.name} />

      <main id="main">
        <Hero t={t.hero} cvHref={CV_HREF} />
        <Work t={t.work} />

        {/* About */}
        <Section id="about" title={t.about.title} className="border-t border-line">
          <p className="max-w-[40rem] text-lg leading-relaxed">{t.about.body}</p>

          <dl className="mt-10 grid gap-6 sm:grid-cols-3">
            {t.about.facts.map((f) => (
              <div key={f.label} className="border-l-2 border-accent pl-4">
                <dt className="sr-only">{f.label}</dt>
                <dd>
                  <span className="display block text-3xl font-bold">{f.value}</span>
                  <span className="mt-1 block text-sm text-muted">{f.label}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-12 rounded-3xl bg-surface p-6 ring-1 ring-line md:p-8">
            <h3 className="text-sm font-semibold text-muted">{t.about.education.title}</h3>
            <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <p className="display text-2xl font-semibold">{t.about.education.school}</p>
              <p className="text-sm tabular-nums text-muted">{t.about.education.period}</p>
            </div>
            <p className="mt-1 text-muted">
              {t.about.education.major}, {t.about.education.faculty}
            </p>
            <p className="mt-4 inline-flex items-baseline gap-2 rounded-full bg-lilac px-4 py-1.5 text-sm">
              {t.about.education.gpaLabel}
              <strong className="font-semibold">{t.about.education.gpa}</strong>
            </p>
          </div>
        </Section>

        {/* Experience + research */}
        <Section id="experience" title={t.experience.title} className="border-t border-line">
          <Timeline items={t.experience.items} />

          <article className="mt-16 rounded-3xl bg-surface p-6 ring-1 ring-line md:p-8">
            <h3 className="text-sm font-semibold text-muted">{t.research.title}</h3>
            <p className="display mt-3 text-xl font-semibold leading-snug md:text-2xl">{t.research.topic}</p>
            <p className="mt-3 text-sm text-muted">
              <span className="font-medium text-accent">{t.research.role}</span>
              <span className="mx-2 text-line">|</span>
              <span className="tabular-nums">{t.research.period}</span>
            </p>
            <ul className="mt-4 space-y-2 text-muted">
              {t.research.points.map((p) => (
                <li key={p} className="relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:size-1.5 before:rounded-full before:bg-ink/25">
                  {p}
                </li>
              ))}
            </ul>
          </article>
        </Section>

        {/* Skills */}
        <Section id="skills" title={t.skills.title} className="border-t border-line">
          <div className="space-y-12">
            {t.skills.groups.map((group, gi) => (
              <div key={group.name}>
                <h3 className="display text-xl font-semibold">{group.name}</h3>
                {gi === 0 ? (
                  <dl className="mt-5 grid gap-x-10 gap-y-6 sm:grid-cols-2">
                    {group.items.map((s) => (
                      <div key={s.name}>
                        <dt className="font-semibold">{s.name}</dt>
                        {s.detail && <dd className="mt-1 text-sm text-muted">{s.detail}</dd>}
                      </div>
                    ))}
                  </dl>
                ) : (
                  <ul className="mt-5 flex flex-wrap gap-2.5">
                    {group.items.map((s) => (
                      <li key={s.name} className="rounded-full bg-surface px-4 py-2 text-sm ring-1 ring-line">
                        {s.name}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </Section>

        {/* Certificates, activities, interests */}
        <Section id="activities" title={`${t.certificates.title} & ${t.activities.title.toLowerCase()}`} className="border-t border-line">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h3 className="display text-xl font-semibold">{t.certificates.title}</h3>
              <ul className="mt-5 divide-y divide-line border-y border-line">
                {t.certificates.items.map((c) => (
                  <li key={c.name} className="flex items-baseline justify-between gap-4 py-3">
                    <span className="font-medium">{c.name}</span>
                    <span className="shrink-0 text-sm tabular-nums text-muted">{c.date}</span>
                  </li>
                ))}
              </ul>

              <h3 className="display mt-12 text-xl font-semibold">{t.interests.title}</h3>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {t.interests.items.map((i) => (
                  <li key={i} className="rounded-full bg-lilac px-4 py-2 text-sm">
                    {i}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="display text-xl font-semibold">{t.activities.title}</h3>
              <ul className="mt-5 space-y-6">
                {t.activities.items.map((a) => (
                  <li key={a.name}>
                    <p className="font-semibold">{a.name}</p>
                    <p className="mt-1 text-muted">{a.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Contact t={t.contact} />
      </main>

      <footer className="bg-ink text-white/55">
        <div className="container-page flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-6 text-sm">
          <p>
            © {new Date().getFullYear()} {t.footer.rights}
          </p>
          <a href="#top" className="hover:text-white">
            {t.footer.backToTop} ↑
          </a>
        </div>
      </footer>
    </>
  );
}
