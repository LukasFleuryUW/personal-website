import { pageMetadata } from "@/lib/seo";
import PageHeader from "@/components/PageHeader";
import ExperienceCard from "@/components/ExperienceCard";
import { roles, earlyJobs, workSlug } from "@/lib/work";

export const metadata = pageMetadata({
  title: "Work | Lukas Fleury",
  description:
    "Engineering co-op experience: Operations Engineering at LiftWerx (wind turbine repair) and heavy-lift engineering drawings at Mammoet for nuclear generating stations in Ontario.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHeader section="§02" eyebrow="work" title="Engineering experience." />
      <div className="mt-14">
        {roles.map((r, i) => (
          <ExperienceCard
            key={r.org}
            id={workSlug(r.org)}
            index={i + 1}
            data={r}
          />
        ))}
      </div>

      <section className="mt-24 border-t border-white/5 pt-10">
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-subtle">
            earlier
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
            during high school
          </span>
        </div>
        <ul className="mt-6 divide-y divide-white/5">
          {earlyJobs.map((j) => (
            <li
              key={j.role}
              className="grid gap-2 py-5 md:grid-cols-[140px_1fr_auto] md:gap-8"
            >
              <div className="font-mono text-xs uppercase tracking-[0.18em] text-ink-subtle">
                {j.period}
              </div>
              <div>
                <div className="text-sm text-ink">
                  {j.role}{" "}
                  <span className="text-ink-subtle">·</span>{" "}
                  <span className="text-ink-muted">{j.org}</span>
                </div>
                <p className="mt-1 max-w-2xl text-xs leading-relaxed text-ink-muted text-haze">
                  {j.note}
                </p>
              </div>
              <div className="hidden text-xs text-ink-subtle md:block">
                {j.place}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
