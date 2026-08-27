"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const SURFBOARD_HOTSPOT = { x: 2, y: 8 } as const;

export function SurfCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || !window.matchMedia("(pointer: fine)").matches) return;

    let frame = 0;
    const move = (event: PointerEvent) => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        cursor.style.transform = `translate3d(${event.clientX - SURFBOARD_HOTSPOT.x}px, ${event.clientY - SURFBOARD_HOTSPOT.y}px, 0)`;
        frame = 0;
      });
      cursor.classList.remove("is-hidden");
    };
    const clickStart = () => cursor.classList.add("is-clicking");
    const clickEnd = () => cursor.classList.remove("is-clicking");
    const hide = () => cursor.classList.add("is-hidden");
    const show = () => cursor.classList.remove("is-hidden");

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", clickStart);
    window.addEventListener("pointerup", clickEnd);
    window.addEventListener("pointercancel", clickEnd);
    window.addEventListener("pointerleave", hide);
    window.addEventListener("pointerenter", show);

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", clickStart);
      window.removeEventListener("pointerup", clickEnd);
      window.removeEventListener("pointercancel", clickEnd);
      window.removeEventListener("pointerleave", hide);
      window.removeEventListener("pointerenter", show);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={cursorRef} className="surf-cursor" aria-hidden="true">
      <div className="surf-cursor-board"><Image src="/surfboard-cursor.svg" alt="" width={48} height={16} unoptimized /></div>
    </div>
  );
}
