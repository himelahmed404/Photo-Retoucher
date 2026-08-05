"use client";

import { useRef, useState } from "react";
import Image from "next/image";

export default function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt = "Before",
  afterAlt = "After",
  className = "",
  priority = false,
}) {
  const ref = useRef(null);
  const [pos, setPos] = useState(50);
  const dragging = useRef(false);

  function move(clientX) {
    const box = ref.current?.getBoundingClientRect();
    if (!box) return;
    const next = ((clientX - box.left) / box.width) * 100;
    setPos(Math.min(90, Math.max(10, next)));
  }

  return (
    <div
      ref={ref}
      className={`relative aspect-[640/494] w-full cursor-col-resize overflow-hidden rounded-2xl border-2 border-[#0041ff] select-none ${className}`}
      onPointerDown={(e) => {
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        move(e.clientX);
      }}
      onPointerMove={(e) => {
        if (dragging.current) move(e.clientX);
      }}
      onPointerUp={() => {
        dragging.current = false;
      }}
    >
      <Image
        src={afterSrc}
        alt={afterAlt}
        fill
        className="object-cover"
        sizes="(max-width: 1024px) 100vw, 640px"
        priority={priority}
      />

      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <Image
          src={beforeSrc}
          alt={beforeAlt}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 640px"
          priority={priority}
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      <span className="absolute top-5 left-5 z-10 rounded-md bg-[#1b263b] px-3.5 py-2 text-base text-white">
        Before
      </span>
      <span className="absolute top-5 right-5 z-10 rounded-md bg-[#0041ff] px-3.5 py-2 text-base text-white">
        After
      </span>

      <div
        className="absolute top-0 bottom-0 z-20 w-0.5 -translate-x-1/2 bg-[#0041ff]"
        style={{ left: `${pos}%` }}
      >
        <div className="absolute top-1/2 left-1/2 size-[42px] -translate-x-1/2 -translate-y-1/2">
          <Image
            src="/Images/Icons/slider-handle.svg"
            alt=""
            fill
            className="object-contain"
          />
        </div>
      </div>
    </div>
  );
}
