import { useEffect } from "react";
import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";

export default function ProjectSection() {
  /*
   * Restore the exact position after returning
   * from a project detail page.
   */
  useEffect(() => {
    const savedPosition = sessionStorage.getItem("projectsScrollPosition");

    if (!savedPosition) {
      return;
    }

    const position = Number(savedPosition);

    const timer = setTimeout(() => {
      window.scrollTo({
        top: position,
        left: 0,
        behavior: "instant",
      });

      sessionStorage.removeItem("projectsScrollPosition");
    }, 50);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="projects"
      className="
        relative
        z-10
        min-h-screen
        bg-[#fafaf8]
        mt-[80px]
        px-[10px]
        py-0
      ">
      {/* ALL PROJECTS GRID */}
      <div
        className="
          grid
          grid-cols-1
          gap-1
          border-4
          border-white
          bg-white
          sm:grid-cols-2
          lg:grid-cols-3
        ">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}

