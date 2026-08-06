"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { asset } from "@/Asset/asset";

export default function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt = "Before",
  afterAlt = "After",
  className = "",
  priority = false,
  compact = false,
  interactive = true,
  aspectClass = "aspect-[640/494]",
}) {
  const ref = useRef(null);
  const [pos, setPos] = useState(50);
  const dragging = useRef(false);
  const resolvedBefore = asset(beforeSrc);
  const resolvedAfter = asset(afterSrc);

  const frame = compact ? "rounded-[9px] border" : "rounded-2xl border-2";
  const badge = compact
    ? "top-2 rounded-[3px] px-1.5 py-0.5 text-[10px]"
    : "top-5 rounded-md px-3.5 py-2 text-base";
  const sizes = compact
    ? "(max-width: 640px) 50vw, 240px"
    : "(max-width: 1024px) 100vw, 1062px";

  function move(clientX) {
    const box = ref.current?.getBoundingClientRect();
    if (!box) return;
    const next = ((clientX - box.left) / box.width) * 100;
    setPos(Math.min(90, Math.max(10, next)));
  }

  return (
    <div
      ref={ref}
      className={`relative w-full overflow-hidden border-[#0041ff] select-none ${aspectClass} ${frame} ${
        interactive ? "cursor-col-resize" : "pointer-events-none"
      } ${className}`}
      onPointerDown={
        interactive
          ? (e) => {
              dragging.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              move(e.clientX);
            }
          : undefined
      }
      onPointerMove={
        interactive
          ? (e) => {
              if (dragging.current) move(e.clientX);
            }
          : undefined
      }
      onPointerUp={
        interactive
          ? () => {
              dragging.current = false;
            }
          : undefined
      }
    >
      <Image
        src={resolvedAfter}
        alt={afterAlt}
        fill
        className="object-cover"
        sizes={sizes}
        priority={priority}
      />

      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <Image
          src={resolvedBefore}
          alt={beforeAlt}
          fill
          className="object-cover"
          sizes={sizes}
          priority={priority}
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      <span
        className={`absolute z-10 bg-[#1b263b] text-white ${badge} ${compact ? "left-2" : "left-5"}`}
      >
        Before
      </span>
      <span
        className={`absolute z-10 bg-[#0041ff] text-white ${badge} ${compact ? "right-2" : "right-5"}`}
      >
        After
      </span>

      <div
        className="absolute top-0 bottom-0 z-20 w-0.5 -translate-x-1/2 bg-[#0041ff]"
        style={{ left: `${pos}%` }}
      >
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ${compact ? "size-4" : "size-[42px]"}`}
        >
          <Image
            src={asset("/Images/Icons/slider-handle.svg")}
            alt=""
            fill
            className="object-contain"
          />
        </div>
      </div>
    </div>
  );
}
