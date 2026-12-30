import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import FeaturedProjects from "@/components/FeaturedProjects";
import { roles, workSlug } from "@/lib/work";

function SectionHeading({
  section,
  eyebrow,
  title,
  href,
  cta,
}: {
  section: string;
  eyebrow: string;
  title: string;
  href: string;
  cta: string;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-subtle">
            {section}
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
            {eyebrow}
          </span>
        </div>
        <h2 className="title mt-4 text-3xl text-ink md:text-4xl">{title}</h2>
      </div>
      <Link
        href={href}
        className="group inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.18em] text-ink-subtle transition hover:text-accent"
      >
        {cta}
        <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <div className="flex flex-col items-center justify-center pt-8 text-center md:pt-0">
        <div className="fade-up">
          <span className="chip-avail inline-flex items-center gap-3 rounded-full border border-accent/40 bg-accent/[0.08] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.22em] text-accent md:text-xs">
            <span
              aria-hidden
              className="chip-dot inline-block h-2 w-2 rounded-full bg-accent"
            />
            Seeking Summer 2027 Co-op
          </span>
        </div>

        {/* Hero title uses the same `.title` utility as the Footer and the
            other PageHeaders so typography stays consistent site-wide. */}
        <h1 className="title title-tight fade-up-1 mt-8 max-w-4xl text-balance text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
          Lukas Fleury.
          <br />
          <span className="text-ink-muted">Mechanical Engineering Student.</span>
        </h1>

        <p className="fade-up-2 mt-8 max-w-xl text-base leading-relaxed text-ink-muted text-haze md:text-lg">
          I design, build, and automate. Robotic arms, drones, and whatever&apos;s
          on the bench next.
        </p>

      </div>

      {/* Projects: one large lead card, the rest below; each links to its page */}
      <section className="fade-up-3 mt-10 md:mt-12">
        <SectionHeading
          section="featured"
          eyebrow="projects"
          title="Things I've built."
          href="/projects"
          cta="All projects"
        />
        <div className="mt-8">
          <FeaturedProjects />
        </div>
      </section>

      {/* Work: static cards, each links to its entry on /work */}
      <section className="mt-24">
        <SectionHeading
          section="experience"
          eyebrow="work"
          title="Where I've worked."
          href="/work"
          cta="Full experience"
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {roles.map((r) => (
            <Link
              key={r.org}
              href={`/work#${workSlug(r.org)}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/8 bg-white/[0.02] transition hover:border-accent/40 hover:bg-white/[0.04] sm:flex-row"
            >
              {r.image ? (
                <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden sm:aspect-auto sm:w-44">
                  <Image
                    src={r.image.src}
                    alt={r.image.alt}
                    fill
                    sizes="(min-width: 640px) 176px, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              ) : null}
              <div className="flex flex-1 flex-col p-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-subtle">
                  {r.period}
                </span>
                <h3 className="title mt-3 text-xl text-ink md:text-2xl">
                  {r.org}
                </h3>
                <p className="mt-1 text-sm text-ink-muted text-haze">
                  {r.role} · {r.place}
                </p>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink-muted text-haze">
                  {r.bullets[0]}
                </p>
                <span
                  aria-hidden
                  className="mt-auto inline-flex items-center gap-1.5 pt-5 font-mono text-xs uppercase tracking-[0.18em] text-ink-subtle transition group-hover:text-accent"
                >
                  Read more
                  <span className="transition group-hover:translate-x-0.5">&rarr;</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
