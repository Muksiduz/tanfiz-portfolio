import { useRef } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { projectReveal, projectImage } from "../animations/projectAnimations";
import { useProjectParallax } from "../animations/parallexAnimations";

export default function ProjectCard({ project, index }) {
  const cardRef = useRef(null);
  const imageY = useProjectParallax(cardRef, 22);

  const coverUrl =
    project.thumbnailImage?.url || project.media?.[0]?.url || "";

  const handleProjectClick = () => {
    sessionStorage.setItem("projectsScrollPosition", String(window.scrollY));
  };

  return (
    <motion.article
      ref={cardRef}
      variants={projectReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.1,
      }}
      className="
        group
        relative
        overflow-hidden
        rounded-none
        bg-neutral-200
      ">
      <Link
        to={`/project/${project.slug}`}
        onClick={handleProjectClick}
        className="block"
        aria-label={`View ${project.title} project`}>
        <div
          className="
            relative
            aspect-[16/11]
            overflow-hidden
          ">
          {/* IMAGE WITH SCROLL PARALLAX */}
          {coverUrl ? (
            <motion.div
              style={{ y: imageY }}
              className="absolute inset-0 scale-[1.18] will-change-transform">
              <motion.img
                src={coverUrl}
                alt={project.title}
                variants={projectImage}
                initial="rest"
                whileHover="hover"
                loading={index < 4 ? "eager" : "lazy"}
                decoding="async"
                className="
                  h-full
                  w-full
                  object-cover
                  transition-transform
                  duration-700
                  ease-out
                  group-hover:scale-[1.04]
                "
              />
            </motion.div>
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-neutral-200 px-6 text-center">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-500">
                {project.title}
              </span>
            </div>
          )}

          {/* OVERLAY */}
          <div
            className="
              pointer-events-none
              absolute
              inset-0
              bg-gradient-to-t
              from-black/70
              via-black/10
              to-transparent
              opacity-0
              transition-opacity
              duration-500
              group-hover:opacity-100
            "
          />

          {/* CONTENT */}
          <div
            className="
              pointer-events-none
              absolute
              bottom-0
              left-0
              right-0
              translate-y-3
              p-5
              text-white
              opacity-0
              transition-all
              duration-500
              group-hover:translate-y-0
              group-hover:opacity-100
            ">
            {(project.projectType || project.year) && (
              <p
                className="
                  mb-1.5
                  font-mono
                  text-[9px]
                  uppercase
                  tracking-[0.22em]
                  text-white/75
                ">
                {[project.projectType, project.year].filter(Boolean).join(" — ")}
              </p>
            )}

            <h3
              className="
                text-lg
                font-medium
                tracking-[-0.02em]
              ">
              {project.title}
            </h3>
          </div>

          {/* NUMBER */}
          <span
            className="
              pointer-events-none
              absolute
              right-4
              top-4
              font-mono
              text-[9px]
              tracking-[0.15em]
              text-white/80
              opacity-0
              transition-opacity
              duration-500
              group-hover:opacity-100
            ">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
