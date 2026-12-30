import Link from "next/link";
import Image from "next/image";
import ProjectCard from "@/components/ProjectCard";
import { projects, slug } from "@/lib/projects";

// Home page projects: the first project gets the large card, the rest sit below it.
// To change which one leads, reorder the array in lib/projects.ts.
export default function FeaturedProjects() {
  const [lead, ...rest] = projects;
  const cover = lead.cardImage ?? lead.image;

  return (
    <div className="grid gap-6">
      <Link
        href={`/projects/${slug(lead.role)}`}
        className="group grid overflow-hidden rounded-2xl border border-white/8 bg-white/[0.02] transition hover:border-accent/40 hover:bg-white/[0.04] md:grid-cols-[1.25fr_1fr]"
      >
        {cover ? (
          <div className="relative aspect-[4/3] w-full overflow-hidden md:aspect-auto md:min-h-[420px]">
            <Image
              src={cover.src}
              alt={cover.alt}
              fill
              priority
              sizes="(min-width: 1152px) 615px, (min-width: 768px) 55vw, 100vw"
              className="object-cover transition duration-500 group-hover:scale-[1.03]"
            />
          </div>
        ) : null}
        <div className="flex flex-col p-6 md:p-8">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-subtle">
            {lead.period}
          </span>
          <h3 className="title mt-3 text-2xl text-ink md:text-3xl">{lead.role}</h3>
          <p className="mt-2 text-ink-muted text-haze">{lead.org}</p>
          <p className="mt-5 line-clamp-5 leading-relaxed text-ink-muted text-haze">
            {lead.bullets[0]}
          </p>
          {lead.tags?.length ? (
            <div className="mt-5 flex flex-wrap gap-2">
              {lead.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/8 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle"
                >
                  {t}
                </span>
              ))}
            </div>
          ) : null}
          <span
            aria-hidden
            className="mt-auto inline-flex items-center gap-1.5 pt-6 font-mono text-xs uppercase tracking-[0.18em] text-accent"
          >
            View project
            <span className="transition group-hover:translate-x-0.5">&rarr;</span>
          </span>
        </div>
      </Link>

      <div className="grid gap-6 md:grid-cols-3">
        {rest.map((p, i) => (
          <ProjectCard
            key={p.role}
            project={p}
            index={i + 2}
            maxTags={3}
            sizes="(min-width: 1152px) 352px, (min-width: 768px) 33vw, 100vw"
          />
        ))}
      </div>
    </div>
  );
}
