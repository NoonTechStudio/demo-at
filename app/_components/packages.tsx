"use client";

import Image from "next/image";
import { useState } from "react";
import { PACKAGES, STAYS, whatsapp } from "./data";
import { WhatsAppIcon } from "./icons";

export function Packages() {
  const [active, setActive] = useState(0);
  const pack = PACKAGES[active];

  return (
    <>
      <div role="group" aria-label="Trip type" className="no-bar -mx-5 flex gap-2 overflow-x-auto px-5 py-1 lg:mx-0 lg:px-0">
        {PACKAGES.map((p, i) => (
          <button
            key={p.type}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className="btn shrink-0 bg-white hover:bg-foam aria-pressed:bg-deep aria-pressed:text-white"
          >
            {p.type}
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 overflow-hidden rounded-[2rem] bg-white lg:grid-cols-[5fr_7fr]">
        <div className="relative min-h-72 overflow-hidden sm:min-h-96">
          <Image key={pack.img} src={`/images/${pack.img}.jpg`} alt={pack.alt} fill sizes="(min-width: 1024px) 500px, 100vw" className="swap object-cover" />
        </div>
        <div className="p-6 sm:p-10">
          <h3 className="font-display text-3xl font-bold">{pack.type} packages</h3>
          <p className="mt-1 max-w-[52ch]" aria-live="polite">{pack.line}</p>
          <ul className="mt-5">
            {pack.names.map((name, i) => (
              <li key={name} className="flex items-center gap-3 border-t border-ink/15 py-4 sm:gap-7">
                <span aria-hidden className="w-8 text-center font-display text-5xl leading-none font-bold text-ember sm:w-12">{i + 3}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-xl leading-tight font-semibold">{name}</span>
                  <span className="block text-[0.95rem] leading-snug">{STAYS[i]}</span>
                </span>
                <a
                  className="btn btn-deep px-4 sm:px-6 max-sm:[&>svg]:hidden"
                  href={whatsapp(`Hi Andaman Tropico! Please send me the price and itinerary for ${name} (${pack.type} package, ${STAYS[i]}).`)}
                  target="_blank"
                  rel="noopener"
                  aria-label={`Get the price for ${name} on WhatsApp`}
                >
                  <WhatsAppIcon /> Get price
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
