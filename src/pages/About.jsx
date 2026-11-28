// src/pages/About.jsx

import { motion } from "motion/react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollToTop";

import profileImage from "../assets/tanfiz.png";

export default function About() {
  return (
    <div className="min-h-screen bg-[#fafaf8] font-custom">
      <Header />

      <main className="px-[6vw] pb-32 pt-[130px] md:px-[8vw] lg:px-[10vw]">
        {/* =====================================
            INTRO
        ====================================== */}

        <section className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          {/* LEFT CONTENT */}

          <motion.div
            initial={{
              opacity: 0,
              y: 40,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="pt-2">
            {/* TITLE */}

            <h1
              className="
                max-w-3xl
                font-custom
                text-[clamp(2.5rem,4.5vw,5rem)]
                font-bold
                leading-[0.98]
                tracking-[-0.045em]
                text-[#0798d2]
              ">
              Hi, I'm Sayed Tanfiz.
            </h1>

            {/* INTRO */}

            <div
              className="
                mt-8
                max-w-2xl
                space-y-5
                font-custom
                text-[15px]
                font-normal
                leading-[1.65]
                text-[#8b9298]
                md:text-[16px]
              ">
              <p>
                I'm a motion graphics and graphic designer focused on movement,
                visual storytelling, and distinctive brand aesthetics.
              </p>

              <p>
                Working across animation, kinetic typography, poster design, and
                visual identity, I bring static ideas to life through frame-by-frame
                rhythm, bold composition, and clean graphic craft.
              </p>

              <p>
                From short-form motion pieces and title sequences to social
                campaigns and print-inspired layouts, my work is rooted in
                strong concepts and purposeful movement.
              </p>
            </div>

            {/* SMALL ACCENT */}

            <div
              className="
                my-7
                h-[4px]
                w-3
                bg-[#0798d2]
              "
            />

            {/* CLOSING STATEMENT */}

            <p
              className="
                max-w-2xl
                font-custom
                text-[15px]
                font-normal
                leading-[1.65]
                text-[#8b9298]
                md:text-[16px]
              ">
              I believe good design doesn't need to shout. With the right pacing,
              sharp typography, and intentional motion, it communicates clearly
              and leaves something memorable behind.
            </p>

            {/* EMAIL */}

            <a
              href="mailto:sayedtanfiz47@gmail.com"
              className="
                mt-8
                inline-block
                font-custom
                text-[20px]
                font-semibold
                tracking-[-0.02em]
                text-[#0798d2]
                transition-opacity
                duration-300
                hover:opacity-50
                md:text-[26px]
              ">
              sayedtanfiz47@gmail.com
            </a>
          </motion.div>

          {/* RIGHT PROFILE IMAGE */}

          <motion.div
            initial={{
              opacity: 0,
              y: 40,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.9,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:sticky lg:top-[130px]">
            <div className="aspect-square w-full overflow-hidden bg-neutral-200">
              <img
                src={profileImage}
                alt="Sayed Tanfiz portrait"
                className="
                  h-full
                  w-full
                  object-cover
                  transition-transform
                  duration-700
                  hover:scale-[1.02]
                "
                loading="eager"
              />
            </div>

            {/* IMAGE CAPTION */}

            <div className="mt-4 flex items-center justify-between">
              <span
                className="
                  font-custom
                  text-[10px]
                  font-normal
                  uppercase
                  tracking-[0.2em]
                  text-[#8b9298]
                ">
                Motion &amp; Graphic Design
              </span>

              <span
                className="
                  font-custom
                  text-[10px]
                  font-normal
                  tracking-[0.2em]
                  text-[#8b9298]
                ">
                2026
              </span>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />

      <ScrollToTop />
    </div>
  );
}
