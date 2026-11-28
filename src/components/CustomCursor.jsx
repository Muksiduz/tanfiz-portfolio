// src/components/CustomCursor.jsx

import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const CURSOR_STYLES = `
  html, body { cursor: none !important; }
  a, button, input, textarea, select, option, label, [role="button"], [role="link"], .btn, .button { cursor: none !important; }

  #my-custom-cursor {
    position: fixed;
    top: 0;
    left: 0;
    z-index: 999999;
    pointer-events: none;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    transform: translate3d(-100px, -100px, 0) translate(-50%, -50%);
    transition: width 0.2s ease, height 0.2s ease, background-color 0.2s, border 0.2s, opacity 0.2s;
    opacity: 0;
    mix-blend-mode: difference;
    width: 23px;
    height: 23px;
    background-color: rgba(255, 255, 255, 1);
    border: 0px solid #ffffff;
  }

  #my-custom-cursor.visible {
    opacity: 1;
  }

  #my-cursor-dot {
    border-radius: 50%;
    transition: all 0.2s;
    width: 2px;
    height: 2px;
    background-color: #ffffff;
  }

  #my-custom-cursor.hovered {
    width: 60px;
    height: 60px;
    background-color: rgba(255, 255, 255, 0.1);
    border: 2px solid #ffffff;
  }

  #my-custom-cursor.hovered #my-cursor-dot {
    width: 4px;
    height: 4px;
    background-color: #ffffff;
  }
`;

const HOVER_TARGETS =
  'a, button, input[type="submit"], input[type="button"], [role="button"], [role="link"], .btn, .button, .cta, .elementor-button';

export default function CustomCursor() {
  const { pathname } = useLocation();

  useEffect(() => {
    const cursor = document.getElementById("my-custom-cursor");
    if (cursor) {
      cursor.classList.remove("hovered");
    }
  }, [pathname]);

  useEffect(() => {
    // Phones and tablets have no mouse: keep their normal behaviour
    if (window.matchMedia("(hover: none), (pointer: coarse)").matches) {
      return undefined;
    }

    const styleSheet = document.createElement("style");
    styleSheet.setAttribute("data-custom-cursor", "true");
    styleSheet.textContent = CURSOR_STYLES;
    document.head.appendChild(styleSheet);

    const cursor = document.createElement("div");
    cursor.id = "my-custom-cursor";
    const dot = document.createElement("div");
    dot.id = "my-cursor-dot";
    cursor.appendChild(dot);
    document.body.appendChild(cursor);

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = -100;
    let y = -100;
    let tx = -100;
    let ty = -100;
    let rafId = 0;

    const moveCursor = (event) => {
      tx = event.clientX;
      ty = event.clientY;
      if (!cursor.classList.contains("visible")) {
        x = tx;
        y = ty;
        cursor.classList.add("visible");
      }
    };

    const follow = () => {
      const k = still ? 1 : 0.2;
      x += (tx - x) * k;
      y += (ty - y) * k;
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      rafId = requestAnimationFrame(follow);
    };
    rafId = requestAnimationFrame(follow);

    const handleMouseLeave = () => {
      cursor.classList.remove("visible");
    };

    const handleMouseOver = (event) => {
      if (event.target instanceof Element && event.target.closest(HOVER_TARGETS)) {
        cursor.classList.add("hovered");
      }
    };

    const handleMouseOut = (event) => {
      if (
        event.target instanceof Element &&
        event.target.closest(HOVER_TARGETS) &&
        (!(event.relatedTarget instanceof Element) ||
          !event.relatedTarget.closest(HOVER_TARGETS))
      ) {
        cursor.classList.remove("hovered");
      }
    };

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.body.addEventListener("mouseover", handleMouseOver);
    document.body.addEventListener("mouseout", handleMouseOut);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.body.removeEventListener("mouseover", handleMouseOver);
      document.body.removeEventListener("mouseout", handleMouseOut);
      cursor.remove();
      styleSheet.remove();
    };
  }, []);

  return null;
}
