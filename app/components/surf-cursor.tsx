"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const SURFBOARD_HOTSPOT = { x: 2, y: 8 } as const;

export function SurfCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const motion = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let x = 0;
    let y = 0;

    function hide() {
      window.cancelAnimationFrame(frame);
      frame = 0;
      cursor?.classList.remove("is-active");
    }

    function move(event: PointerEvent) {
      if (!motion.matches || event.pointerType !== "mouse" ||
          !(event.target instanceof Element) || !event.target.closest(".hero-image-frame")) {
        hide();
        return;
      }
      x = event.clientX - SURFBOARD_HOTSPOT.x;
      y = event.clientY - SURFBOARD_HOTSPOT.y;
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        cursor?.style.setProperty("transform", `translate3d(${x}px, ${y}px, 0)`);
        cursor?.classList.add("is-active");
      });
    }

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("blur", hide);
    motion.addEventListener("change", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("blur", hide);
      motion.removeEventListener("change", hide);
      hide();
    };
  }, []);

  return (
    <div ref={cursorRef} className="surf-cursor" aria-hidden="true">
      <Image src="/surfboard-cursor.svg" alt="" width={48} height={16} unoptimized />
    </div>
  );
}
