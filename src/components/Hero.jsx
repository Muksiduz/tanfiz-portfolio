// src/components/Hero.jsx

import { useEffect, useState } from "react";

import heroVideo from "../assets/heroVideo.mp4";
import landscapeVideo from "../assets/landscape.mp4";

export default function Hero() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 767px)").matches
      : false,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");

    const handleChange = (event) => {
      setIsMobile(event.matches);
    };

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  const currentVideo = isMobile ? landscapeVideo : heroVideo;

  return (
    <section
      data-no-draw
      className="sticky top-0 z-0 h-[80vh] w-full overflow-hidden bg-black">
      <video
        key={currentVideo}
        src={currentVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="h-full w-full object-cover"
      />
    </section>
  );
}
