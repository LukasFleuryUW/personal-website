import { pageMetadata } from "@/lib/seo";
import PageHeader from "@/components/PageHeader";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/projects";

export const metadata = pageMetadata({
  title: "Projects | Lukas Fleury",
  description:
    "Personal builds: an 8-inch autonomous drone with GPS waypoint navigation, a 5-DOF pick-and-place robotic arm, a 28:1 two-stage planetary gearbox, and a valvetronic dual-exit exhaust.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHeader section="§03" eyebrow="projects" title="Engineering projects." />

      <div className="fade-up-2 mt-12 grid gap-6 sm:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectCard key={p.role} project={p} index={i + 1} />
        ))}
      </div>
    </>
  );
}
