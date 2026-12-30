import Image from "next/image";
import { pageMetadata } from "@/lib/seo";
import PageHeader from "@/components/PageHeader";

export const metadata = pageMetadata({
  title: "About | Lukas Fleury",
  description:
    "Waterloo Mechanical Engineering student with a shop-first approach to CAD, with co-op experience at LiftWerx and Mammoet.",
  path: "/about",
});

const stack = [
  { k: "CAD", v: "SolidWorks (CSWP) · AutoCAD · Inventor" },
  { k: "Design", v: "FEA · GD&T (ASME Y14.5) · DFM" },
  { k: "CAM", v: "Mastercam" },
  { k: "Shop", v: "Manual Mill · Lathe · CNC · Laser Cutting · FDM Printing · MIG · Soldering" },
  { k: "Code", v: "Python · C++ · MATLAB · Excel VBA" },
  { k: "Control", v: "ROS 2 · MoveIt 2 · RViz · Arduino · Betaflight · ArduPilot" },
  { k: "Tools", v: "PDM · SAP · Jira" },
];

const facts = [
  { k: "Based", v: "Cambridge, ON" },
  { k: "School", v: "University of Waterloo · BASc Mechanical Engineering" },
  { k: "Grad", v: "Expected April 2030" },
  { k: "Recent", v: "Operations Engineering Co-op · LiftWerx" },
  { k: "Next", v: "Available for Summer 2027 co-op" },
];

const timeline = [
  {
    year: "Aug–Dec 2026",
    title: "LiftWerx · Operations Engineering Co-op",
    body: "Coordinated wind turbine repairs and developed lift plans supporting 12 field crews across North America. Designed a hydraulic extraction device for yaw drive removal and a custom fixture for a 2,000 kg load, assessed with FEA.",
  },
  {
    year: "Jan–May 2026",
    title: "Mammoet · Engineering Co-op",
    body: "50+ fabrication drawings for crane and heavy-lift equipment, assembly and operational drawings for jack-and-slide and SPMT systems, and installation drawings for nuclear generating stations in Ontario.",
  },
  {
    year: "2025",
    title: "University of Waterloo",
    body: "Started BASc in Mechanical Engineering, expected April 2030. Joined WATFlight on the Mechanical team.",
  },
  {
    year: "2024",
    title: "Skills Ontario · Precision Machining",
    body: "1st place at the Waterloo Regional Competition; went on to compete at provincials.",
  },
  {
    year: "'23–'24",
    title: "The Welmar Group · Sheet Metal",
    body: "Two summers installing commercial HVAC on live job sites across southern Ontario.",
  },
  {
    year: "'23–'25",
    title: "Cambridge Mill · Line Cook",
    body: "Cooked on the line at Pearle Hospitality's Cambridge Mill through high school. First place I learned to work fast and hold a standard under pressure.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        section="§01"
        eyebrow="about"
        title="Shop first, then CAD."
      />

      <div className="mt-10 grid gap-10 md:grid-cols-[240px_1fr] md:gap-14">
        <div className="fade-up-1">
          <div className="relative aspect-square w-full max-w-[240px] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
            <Image
              src="/images-dec-06/headshot.jpg"
              alt="Portrait of Lukas Fleury"
              fill
              sizes="(min-width: 768px) 240px, 60vw"
              className="object-cover"
              priority
            />
          </div>
        </div>

        <div className="max-w-2xl space-y-6 text-lg leading-relaxed text-ink-muted text-haze">
          <p className="fade-up-2">
            My interest in engineering started well before university. I spent
            time working in both manufacturing and sheet metal shops, which gave
            me an appreciation for how things are actually made and the people
            behind the work. I&apos;ve spent hundreds of hours operating
            manufacturing equipment, and had the opportunity to compete
            provincially in precision machining. That taught me to learn from
            others, take responsibility, and work as part of a team.
          </p>
          <p className="fade-up-2">
            I also developed hands-on projects for the Ontario Youth
            Apprenticeship Program (OYAP) curriculum. The projects were made
            for 80+ students and cover blueprint reading, manual milling,
            turning, CNC machining, and 3D printing.
          </p>
          <p className="fade-up-2">
            Through high school and university design teams, I&apos;ve had the
            chance to put that approach into practice. I&apos;ve worked
            alongside others to tackle challenging problems, develop ideas, and
            turn designs into something tangible.
          </p>
          <p className="fade-up-2">
            My co-op experiences at <span className="text-ink">Mammoet</span>{" "}
            and <span className="text-ink">LiftWerx</span> have given me a
            better understanding of the role engineering plays in real-world
            operations. At Mammoet, I worked around nuclear infrastructure,
            contributing to equipment designs and engineering drawings used by
            field personnel. At LiftWerx, I developed lift plans for crews
            carrying out major wind turbine repairs, including gearbox,
            bearing, hub, and blade exchanges. Both experiences have reinforced
            how much precision, communication, and safety matter when
            engineering decisions make their way into the field.
          </p>
          <p className="fade-up-2">
            I enjoy the connection between engineering design and hands-on
            work. Whether it&apos;s developing a CAD model, preparing a drawing
            for fabrication, or working through a problem with someone on the
            shop floor, I&apos;m most interested in seeing engineering translate
            into something practical.
          </p>
        </div>
      </div>

      <section className="mt-20 grid gap-10 border-t border-white/5 pt-10 md:grid-cols-2">
        <Col title="Quick facts" rows={facts} />
        <Col title="Stack" rows={stack} />
      </section>

      <section className="mt-20 border-t border-white/5 pt-10">
        <h2 className="title text-xl md:text-2xl">The road here</h2>
        <ol className="mt-8 space-y-6">
          {timeline.map((t) => (
            <li
              key={t.title}
              className="grid gap-2 border-l border-white/10 pl-6 md:grid-cols-[140px_1fr] md:gap-8 md:border-l-0 md:pl-0"
            >
              <div className="font-mono text-xs uppercase tracking-[0.18em] text-ink-subtle">
                {t.year}
              </div>
              <div>
                <div className="text-ink">{t.title}</div>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted text-haze">
                  {t.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-20 border-t border-white/5 pt-10">
        <h2 className="title text-xl md:text-2xl">Outside of engineering</h2>

        <div className="mt-8 grid items-center gap-8 lg:grid-cols-[560px_1fr] lg:gap-12">
          <div className="grid grid-cols-2 gap-4 lg:max-w-[560px]">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-white/8 bg-white/[0.02]">
              <Image
                src="/images/car.png"
                alt="My personal vehicle"
                fill
                sizes="(min-width: 1024px) 280px, 45vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-white/8 bg-white/[0.02]">
              <Image
                src="/images-dec-06/outsideofeng.PNG"
                alt="Lukas outside of engineering"
                fill
                sizes="(min-width: 1024px) 280px, 45vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="max-w-xl space-y-6 text-lg leading-relaxed text-ink-muted text-haze">
            <p>
              Outside of engineering, I&apos;m usually still finding ways to
              work with my hands. Whether it&apos;s working on my own car, from
              coil-overs and headlight swaps to exhaust work, or tinkering on
              random projects, I&apos;ve always enjoyed figuring out how things
              work and making them better. I tend to look for any excuse to make
              something myself rather than buy it. There&apos;s something
              especially satisfying about taking an idea from a drawing and
              turning it into something real.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

function Col({
  title,
  rows,
}: {
  title: string;
  rows: { k: string; v: string }[];
}) {
  return (
    <div>
      <h2 className="title text-lg md:text-xl">{title}</h2>
      <dl className="mt-6 space-y-4">
        {rows.map((r) => (
          <div key={r.k} className="flex gap-6">
            <dt className="w-16 shrink-0 text-xs uppercase tracking-[0.14em] text-ink-subtle">
              {r.k}
            </dt>
            <dd className="text-ink">{r.v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
