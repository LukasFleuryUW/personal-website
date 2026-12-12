import type { Experience } from "@/components/ExperienceCard";

export const roles: Experience[] = [
  {
    role: "Operations Engineer Co-op",
    org: "LiftWerx",
    place: "Cambridge, ON",
    period: "Aug–Dec 2026 · current",
    bullets: [
      "Coordinated turbine repair operations and developed lift plans supporting 12 field crews, evaluating equipment requirements, site constraints, logistics, and safe execution across active wind farms.",
      "Designed a custom hydraulic extraction device for turbine yaw drive removal, utilizing bed-plate reaction forces to overcome seized M20 fasteners and restricted nacelle access.",
      "Engineered the design and implementation of custom equipment fixtures and rigging systems, enabling major turbine component replacement without extensive crane teardown.",
    ],
    tags: ["Wind Energy", "Lift Planning", "Design", "PDM"],
    image: {
      src: "/images/liftwerx-turbine.jpg",
      alt: "LiftWerx up-tower crane servicing a wind turbine hub",
    },
  },
  {
    role: "Engineering Co-op",
    org: "Mammoet",
    place: "Puslinch, ON",
    period: "Jan–May 2026",
    bullets: [
      "Generated and revised 50+ fabrication drawings for crane and heavy-lift equipment, interpreting engineering specifications and manufacturing requirements to support mass fabrication and assembly.",
      "Created detailed assembly, setup, and operational drawings for jack-and-slide and SPMT heavy-lift systems, translating engineering configurations into field-ready technical documentation.",
      "Developed installation drawings supporting 150-ton transformer installations at Bruce Power and 100-ton steam generator replacements at Pickering Nuclear.",
    ],
    tags: ["AutoCAD", "Operations", "Heavy Lift", "Nuclear"],
    image: {
      src: "/images/mammoet-crane.jpg",
      alt: "Mammoet crawler crane lifting a component onto a nuclear generating station",
    },
  },
];

export const earlyJobs = [
  {
    role: "Sheet Metal Worker",
    org: "The Welmar Group",
    place: "Guelph, ON",
    period: "Summers '23 + '24",
    note: "Installed commercial HVAC duct systems from blueprints across job sites. First hands-on exposure to reading drawings and fitting parts under real field conditions.",
  },
  {
    role: "Line Cook",
    org: "Cambridge Mill · Pearle Hospitality",
    place: "Cambridge, ON",
    period: "2023 – 2025",
    note: "Cooked on the line through high school. Learned to work fast, run a station cleanly, and hold a standard when the pass is stacked.",
  },
];

// Anchor id for each role on /work, e.g. /work#liftwerx
export function workSlug(org: string) {
  return org
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
