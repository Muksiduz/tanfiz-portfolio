// src/pages/ProjectDetail.jsx

import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { motion } from "motion/react";

import { useProjectStore } from "../store/useProjectStore";
import ScrollToTop from "../components/ScrollToTop";

function extractYouTubeId(value) {
  if (!value) return null;
  const trimmed = String(value).trim();
  if (!trimmed) return null;

  const urlMatch = trimmed.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/,
  );
  return urlMatch ? urlMatch[1] : trimmed;
}

export default function ProjectDetail() {
  const { slug } = useParams();

  const project = useProjectStore((state) => state.currentProject);
  const loadingDetail = useProjectStore((state) => state.loadingDetail);
  const errorDetail = useProjectStore((state) => state.errorDetail);
  const fetchProjectBySlug = useProjectStore(
    (state) => state.fetchProjectBySlug,
  );

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });

    fetchProjectBySlug(slug);
  }, [slug, fetchProjectBySlug]);

  if (loadingDetail && !project) {
    return (
      <main className="min-h-screen bg-[#fafaf8] px-[5vw] pb-28 pt-10 md:px-[10vw]">
        <div className="mx-auto max-w-4xl">
          <div className="h-4 w-32 animate-pulse bg-neutral-200" />
          <div className="mx-auto mt-14 h-10 w-2/3 animate-pulse bg-neutral-200" />
          <div className="mt-10 aspect-video w-full animate-pulse bg-neutral-200" />
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            <div className="space-y-3">
              <div className="h-4 w-full animate-pulse bg-neutral-200" />
              <div className="h-4 w-5/6 animate-pulse bg-neutral-200" />
              <div className="h-4 w-4/6 animate-pulse bg-neutral-200" />
            </div>
            <div className="space-y-2.5">
              <div className="h-4 w-1/2 animate-pulse bg-neutral-200" />
              <div className="h-4 w-2/3 animate-pulse bg-neutral-200" />
              <div className="h-4 w-1/2 animate-pulse bg-neutral-200" />
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (!project) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#fafaf8] px-6">
        <div className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-500">
            {errorDetail || "Project not found"}
          </p>

          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-700 underline underline-offset-4 hover:text-black">
            <ArrowLeft size={13} strokeWidth={1.5} />
            Back to projects
          </Link>
        </div>
      </main>
    );
  }

  const youtubeId = extractYouTubeId(project.videoId);
  const coverUrl = project.thumbnailImage?.url || "";
  const roles = Array.isArray(project.role)
    ? project.role.filter(Boolean)
    : [];
  const mediaItems = Array.isArray(project.media) ? project.media : [];

  const metadataRows = [
    project.year ? { label: "Year", value: String(project.year) } : null,
    project.projectType
      ? { label: "Project Type", value: project.projectType }
      : null,
    roles.length > 0 ? { label: "Role", value: roles.join(", ") } : null,
  ].filter(Boolean);

  return (
    <main className="min-h-screen bg-[#fafaf8] text-[#242424]">
      {/* =====================================================
          TOP BAR + CENTERED TITLE
      ===================================================== */}
      <section className="px-[5vw] pt-8 md:px-[10vw] md:pt-12">
        <div className="mx-auto max-w-5xl">
          <Link
            to="/"
            className="
              inline-flex
              items-center
              gap-2
              font-mono
              text-[10px]
              uppercase
              tracking-[0.2em]
              text-neutral-500
              transition-colors
              hover:text-black
            ">
            <ArrowLeft size={13} strokeWidth={1.5} />
            Back to projects
          </Link>
        </div>

        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-10 max-w-2xl text-center md:mt-14">
          <h1
            className="
              text-[clamp(1.85rem,3.4vw,2.85rem)]
              font-light
              leading-[1.18]
              tracking-[-0.025em]
              text-[#2c388f]
            ">
            {project.title}
          </h1>
        </motion.header>
      </section>

      {/* =====================================================
          HERO VIDEO OR COVER IMAGE
      ===================================================== */}
      {(youtubeId || coverUrl) && (
        <section className="px-[5vw] pt-10 md:px-[10vw] md:pt-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mx-auto max-w-5xl">
            {youtubeId ? (
              <div className="relative aspect-video w-full overflow-hidden bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${youtubeId}?rel=0`}
                  title={`${project.title} video`}
                  className="absolute inset-0 h-full w-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            ) : (
              <div className="overflow-hidden bg-neutral-200">
                <img
                  src={coverUrl}
                  alt={project.title}
                  className="max-h-[78vh] w-full object-cover"
                />
              </div>
            )}
          </motion.div>
        </section>
      )}

      {/* =====================================================
          TWO-COLUMN ABOUT + METADATA CREDITS
      ===================================================== */}
      {(project.about || metadataRows.length > 0) && (
        <section className="px-[5vw] pt-10 md:px-[10vw] md:pt-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="
              mx-auto
              grid
              max-w-4xl
              grid-cols-1
              gap-8
              md:grid-cols-[1.05fr_0.95fr]
              md:gap-16
            ">
            {/* LEFT — ABOUT */}
            <div className=" text-[15px] leading-[1.7] text-[#242424] md:text-[18px]">
              <p className="font-medium text-neutral-800">{project.title}</p>
              {project.about && (
                <p className="mt-3 font-semibold whitespace-pre-line text-neutral-600">
                  {project.about}
                </p>
              )}
            </div>

            {/* RIGHT — CREDITS / DETAILS */}
            {metadataRows.length > 0 && (
              <dl className="space-y-1 text-[15px] leading-[1.7] md:text-[18px]">
                {metadataRows.map((item) => (
                  <div key={item.label} className="flex flex-wrap gap-x-1.5">
                    <dt className="font-inter font-medium text-neutral-700">
                      {item.label} :
                    </dt>
                    <dd className="font-semibold  text-[#2c388f]">{item.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </motion.div>
        </section>
      )}

      {/* =====================================================
          MEDIA FRAMES (IMAGE / GIF IN DISPLAY ORDER)
      ===================================================== */}
      {mediaItems.length > 0 && (
        <section className="px-[5vw] pt-16 md:px-[10vw] md:pt-20">
          <div className="mx-auto max-w-5xl">
            <h2 className=" font-inter
                text-[28px]
                font-medium text-center text-[#2c388f]">
              Storyboard / Style frames
            </h2>

            <div className="mt-8 space-y-5 md:space-y-6">
              {mediaItems.map((item, index) => (
                <motion.figure
                  key={item._id || item.fileId || `${item.url}-${index}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.65,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="overflow-hidden">
                  <img
                    src={item.url}
                    alt={item.alt || `${project.title} frame ${index + 1}`}
                    loading={index < 2 ? "eager" : "lazy"}
                    decoding="async"
                    className="w-full bg-neutral-200 object-cover"
                  />

                  {item.alt && (
                    <figcaption className="mt-2.5 text-center text-[12px] text-neutral-500">
                      {item.alt}
                    </figcaption>
                  )}
                </motion.figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =====================================================
          ENDING STATEMENT
      ===================================================== */}
      {project.endingStatement && (
        <section className="px-[5vw] pt-16 md:px-[10vw] md:pt-20">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-xl whitespace-pre-line text-center text-[13px] leading-[1.75] text-neutral-700 md:text-[13.5px]">
            {project.endingStatement}
          </motion.p>
        </section>
      )}

      {/* =====================================================
          FOOTER NAV
      ===================================================== */}
      <section className="px-[5vw] pb-28 pt-20 md:px-[10vw]">
        <div
          className="
            mx-auto
            flex
            max-w-4xl
            items-center
            justify-between
            border-t
            border-neutral-200
            pt-8
          ">
          <Link
            to="/"
            className="
              font-mono
              text-[10px]
              uppercase
              tracking-[0.2em]
              text-neutral-500
              transition-colors
              hover:text-black
            ">
            ← All projects
          </Link>

          {project.year && (
            <span className="font-mono text-[10px] tracking-[0.2em] text-neutral-400">
              {project.year}
            </span>
          )}
        </div>
      </section>

      <ScrollToTop />
    </main>
  );
}
