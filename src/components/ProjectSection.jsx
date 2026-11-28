import { useEffect, useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useProjectStore } from "../store/useProjectStore";
import ProjectCard from "./ProjectCard";

export default function ProjectSection() {
  const sectionRef = useRef(null);

  const projects = useProjectStore((state) => state.projects);
  const loadingList = useProjectStore((state) => state.loadingList);
  const errorList = useProjectStore((state) => state.errorList);
  const fetchProjects = useProjectStore((state) => state.fetchProjects);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start 20%"],
  });

  const rawSectionY = useTransform(scrollYProgress, [0, 1], [60, 0]);
  const sectionY = useSpring(rawSectionY, {
    stiffness: 90,
    damping: 24,
    mass: 0.4,
  });

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  /*
   * Restore the exact position after returning
   * from a project detail page.
   */
  useEffect(() => {
    if (loadingList || projects.length === 0) {
      return;
    }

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
  }, [loadingList, projects.length]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="
        relative
        z-10
        mt-4
        overflow-hidden
        bg-[#fafaf8]
        px-[10px]
        py-0
        md:mt-[60px]
      ">
      <motion.div style={{ y: sectionY }} className="will-change-transform">
        {/* LOADING SKELETON */}
        {loadingList && projects.length === 0 && (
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
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="aspect-[16/11] animate-pulse bg-neutral-200/80"
              />
            ))}
          </div>
        )}

        {/* ERROR STATE */}
        {!loadingList && errorList && projects.length === 0 && (
          <div className="flex min-h-[40vh] flex-col items-center justify-center px-6 text-center">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-500">
              {errorList}
            </p>
            <button
              type="button"
              onClick={() => fetchProjects({ force: true })}
              className="
                mt-5
                border
                border-neutral-400
                px-5
                py-2
                font-mono
                text-[10px]
                uppercase
                tracking-[0.2em]
                text-neutral-700
                transition-colors
                hover:border-neutral-900
                hover:bg-neutral-900
                hover:text-white
              ">
              Retry
            </button>
          </div>
        )}

        {/* EMPTY STATE */}
        {!loadingList && !errorList && projects.length === 0 && (
          <div className="flex min-h-[40vh] items-center justify-center px-6 text-center">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-400">
              No projects published yet.
            </p>
          </div>
        )}

        {/* ALL PROJECTS GRID */}
        {projects.length > 0 && (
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
              <ProjectCard
                key={project._id || project.slug}
                project={project}
                index={index}
              />
            ))}
          </div>
        )}
      </motion.div>
    </section>
  );
}
