"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CircleMinus, CirclePlus } from "lucide-react";

export default function FaqItem({ question, answer, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div
      className={`rounded-2xl border border-[#205cd4]/40 bg-white p-4 ${
        open ? "rounded-2xl" : "rounded-xl"
      }`}
    >
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-start gap-5 text-left"
        aria-expanded={open}
      >
        {open ? (
          <CircleMinus
            className="mt-1 size-10 shrink-0 text-[#0041ff]"
            strokeWidth={1.5}
          />
        ) : (
          <CirclePlus
            className="mt-1 size-10 shrink-0 text-[#0041ff]"
            strokeWidth={1.5}
          />
        )}
        <span className="font-roboto text-base leading-[1.4] font-medium text-[#1b263b]">
          {question}
        </span>
      </button>

      {open && answer && (
        <p className="mt-3.5 ml-[60px] font-roboto text-base leading-normal text-[#4c515b]/60">
          {answer}
        </p>
      )}
    </div>
  );
}
