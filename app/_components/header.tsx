"use client";

import Image from "next/image";
import { useState } from "react";
import { NAV, PHONE, PHONE_HREF } from "./data";
import { Icon } from "./icons";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-40 bg-white shadow-[0_1px_0_#05303f1a]"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        {/* The logo hangs below the bar like a luggage tag */}
        <a href="#top" className="relative z-10 self-start rounded-b-2xl bg-white px-3 pt-2 pb-2.5 shadow-[0_10px_20px_-12px_#05303f66] lg:-ml-3">
          <Image src="/images/logo.png" alt="Andaman Tropico, home" width={900} height={509} preload sizes="180px" className="h-[4.6rem] w-auto lg:h-[5.6rem]" />
        </a>
        <nav aria-label="Main" className="hidden gap-8 font-semibold lg:flex">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} className="py-2 underline-offset-8 decoration-ember decoration-[3px] hover:underline">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-5">
          <a href={PHONE_HREF} className="hidden items-center gap-2 font-semibold whitespace-nowrap hover:text-sea xl:flex">
            <Icon name="phone" /> {PHONE}
          </a>
          <a href="#plan" className="btn btn-sun hidden sm:inline-flex">Plan my trip</a>
          <button
            type="button"
            className="grid size-12 place-items-center rounded-full bg-foam lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
      <nav id="mobile-nav" aria-label="Mobile" hidden={!open} className="absolute inset-x-0 top-full bg-white px-5 pt-12 pb-6 shadow-xl lg:hidden">
        {[...NAV, ["Plan my trip", "#plan"] as const].map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)} className="block border-b border-ink/10 py-3.5 font-display text-2xl font-semibold">
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
