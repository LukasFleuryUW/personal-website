import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects | Lukas Fleury",
  description:
    "Personal builds: 8\" autonomous waypoint quadcopter designed, PID-tuned, and taught to fly its own routes, a valvetronic dual-exit exhaust, and SkillsOntario precision machining.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader section="§03" eyebrow="projects" title="On my own time." />

      <div className="fade-up-2 mt-12 grid gap-6 sm:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectCard key={p.role} project={p} index={i + 1} />
        ))}
      </div>
    </>
  );
}
