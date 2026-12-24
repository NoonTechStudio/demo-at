"use client";

import Image from "next/image";
import { useState } from "react";
import { ISLANDS } from "./data";

export function Islands() {
  const [active, setActive] = useState(4);

  return (
    <div className="no-bar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 lg:mx-0 lg:h-[34rem] lg:gap-2.5 lg:overflow-visible lg:px-0">
      {ISLANDS.map((isle, i) => {
        const on = i === active;
        return (
          <button
            key={isle.name}
            type="button"
            aria-pressed={on}
            onClick={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            className="isle group relative h-[26rem] overflow-hidden rounded-3xl bg-deep text-left text-white sm:max-w-80 lg:h-full lg:max-w-none"
          >
            <Image src={`/images/${isle.img}.jpg`} alt={isle.alt} fill sizes="(min-width: 1024px) 660px, 78vw" className="object-cover" />
            <span className="absolute inset-0 bg-linear-to-t from-abyss via-abyss/25 via-45% to-transparent" />
            <span className={`absolute inset-x-0 bottom-0 block p-6 lg:w-[30rem] lg:p-8 lg:transition-opacity lg:duration-300 ${on ? "lg:opacity-100 lg:delay-150" : "lg:opacity-0"}`}>
              <span className="block font-display text-3xl leading-tight font-bold lg:text-4xl">{isle.name}</span>
              {isle.aka && <span className="block font-semibold text-sun">{isle.aka}</span>}
              <span className="mt-2 block leading-snug lg:text-lg">{isle.text}</span>
            </span>
            <span aria-hidden className={`absolute bottom-6 left-1/2 hidden -translate-x-1/2 rotate-180 font-display text-xl font-semibold whitespace-nowrap [writing-mode:vertical-rl] lg:block lg:transition-opacity ${on ? "lg:opacity-0" : "lg:opacity-100"}`}>
              {isle.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}
