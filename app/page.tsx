import Image from "next/image";
import {
  ACTIVITIES, ADDRESS, EMAIL, EMAIL_2, FAQS, MAPS_HREF, MONTHS, NAV, PACKAGES,
  PHONE, PHONE_2, PHONE_2_HREF, PHONE_HREF, REVIEWS, REVIEWS_HREF, whatsapp,
} from "./_components/data";
import { Enquiry } from "./_components/enquiry";
import { Header } from "./_components/header";
import { Icon, WhatsAppIcon, type IconName } from "./_components/icons";
import { Islands } from "./_components/islands";
import { Packages } from "./_components/packages";
import { QuickPlan } from "./_components/quick-plan";

const SERVICES: [IconName, string][] = [
  ["hotel", "Hotels"],
  ["cab", "Cabs"],
  ["ferry", "Ferry tickets"],
  ["bike", "Bike rental"],
  ["mask", "Water sports"],
  ["palm", "Full packages"],
];

const HELLO = whatsapp("Hi Andaman Tropico! I'd like to plan a trip.");

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: "Andaman Tropico",
  url: "https://andamantropico.com",
  telephone: "+919474232207",
  email: EMAIL,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Shop No. 5, Tamizhar Sangam Building, Phongychoung",
    addressLocality: "Port Blair",
    addressRegion: "Andaman and Nicobar Islands",
    postalCode: "744101",
    addressCountry: "IN",
  },
  sameAs: ["https://www.facebook.com/andamantropico", "https://www.instagram.com/andamantropico/"],
};

/** The double wave from under the logo's wordmark, used where one band meets the next. */
function Wave({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden className={`block h-10 w-full sm:h-16 lg:h-[5.6rem] ${className}`}>
      <path opacity=".45" fill="currentColor" d="M0 52C190 4 380 0 620 38s520 52 820-14v66H0Z" />
      <path fill="currentColor" d="M0 74C230 22 430 26 690 58s500 30 750-16v48H0Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <a href="#main" className="sr-only z-50 rounded-full bg-white px-5 py-3 font-bold focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <span id="top" className="absolute top-0" />
      <Header />

      <main id="main">
        <section className="relative isolate flex min-h-[calc(100svh-4.5rem)] flex-col justify-between overflow-hidden bg-sea">
          <Image src="/images/radhanagar-beach.jpg" alt="Two people walking along Radhanagar Beach beside tall forest" fill preload sizes="100vw" className="-z-20 object-cover object-[42%_100%] lg:object-bottom" />
          <div className="absolute inset-0 -z-10 bg-linear-to-br from-[#003a6b]/75 via-[#003a6b]/25 via-45% to-transparent" />
          <div className="wrap pt-20 pb-10 text-white lg:pt-28">
            <h1 className="rise max-w-[13ch] font-display text-[clamp(2.9rem,7.2vw,6rem)] leading-[0.98] font-bold tracking-[-0.025em] text-balance">
              Your Andaman trip, planned by locals
            </h1>
            <p className="rise mt-6 max-w-[42ch] text-lg leading-relaxed font-medium [animation-delay:.12s] sm:text-xl">
              We live in Port Blair. Tell us when you&apos;re coming and we&apos;ll arrange the hotels, cabs, ferries and dives.
            </p>
            <a href={REVIEWS_HREF} target="_blank" rel="noopener" className="rise mt-6 inline-flex items-center gap-3 font-semibold underline-offset-4 [animation-delay:.2s] hover:underline">
              <span aria-hidden className="text-xl tracking-wider text-sun">★★★★★</span> Rated 5 stars on Google
            </a>
          </div>
          <div className="wrap rise pb-8 [animation-delay:.3s] lg:pb-12">
            <QuickPlan />
          </div>
        </section>

        <section aria-label="What we book for you" className="bg-deep text-white">
          <ul className="wrap grid grid-cols-2 gap-x-6 gap-y-5 py-8 font-semibold sm:grid-cols-3 lg:flex lg:justify-between">
            {SERVICES.map(([icon, label]) => (
              <li key={label} className="flex items-center gap-3"><Icon name={icon} width={28} height={28} className="shrink-0 text-sun" /> {label}</li>
            ))}
          </ul>
        </section>

        <section id="islands" className="py-20 lg:py-28">
          <div className="wrap">
            <div className="mb-10 grid gap-4 lg:grid-cols-2 lg:items-end">
              <h2 className="title">Eight stops, from north to south</h2>
              <p className="max-w-[52ch] lg:justify-self-end">Most first trips cover Port Blair, Havelock and Neil. With a few more days, we can take you much further up the map.</p>
            </div>
            <Islands />
          </div>
        </section>

        <section id="packages" className="bg-foam py-20 lg:py-28">
          <div className="wrap">
            <div className="mb-9 flex flex-wrap items-end justify-between gap-6">
              <h2 className="title max-w-[15ch]">Pick who&apos;s going and how long you have</h2>
              <p className="max-w-[34ch] rounded-2xl bg-sun px-5 py-4 leading-snug font-semibold text-abyss">Book early and save up to 20%. Every package can be changed to suit you.</p>
            </div>
            <Packages />
          </div>
        </section>

        <section id="activities">
          <div className="sky-to-surface">
            <Wave className="-mt-px rotate-180 text-foam" />
            <div className="wrap grid gap-10 pt-14 pb-24 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:pt-20 lg:pb-32">
              <div>
                <h2 className="title max-w-[12ch]">How deep do you want to go?</h2>
                <p className="mt-5 max-w-[38ch] text-lg">Eight ways to enjoy the sea, from up in the air to down on the reef. Prices are in rupees. Tap one to book it.</p>
              </div>
              <Zone {...ACTIVITIES[0]} />
            </div>
          </div>
          <div className="surface-to-floor -mt-px text-white">
            <div className="wrap space-y-14 pt-4 pb-20 lg:space-y-20 lg:pb-28">
              {ACTIVITIES.slice(1).map((z) => <Zone key={z.zone} {...z} />)}
            </div>
            <Wave className="-mb-px text-sun" />
          </div>
        </section>

        <section id="reviews" className="bg-sun py-16 text-abyss lg:py-24">
          <div className="wrap grid gap-12 lg:grid-cols-[7fr_5fr] lg:gap-20">
            <div>
              <h2 className="text-lg font-bold">What our guests say</h2>
              <blockquote className="mt-5">
                <p className="font-display text-[clamp(1.8rem,3.7vw,3.1rem)] leading-[1.14] font-semibold tracking-[-0.015em] text-pretty">“{REVIEWS[0].quote}”</p>
                <footer className="mt-6 text-lg font-bold">{REVIEWS[0].name}</footer>
              </blockquote>
              <a href={REVIEWS_HREF} target="_blank" rel="noopener" className="btn btn-deep mt-9">Read our Google reviews</a>
            </div>
            <div className="divide-y-2 divide-abyss/20">
              {REVIEWS.slice(1).map((r) => (
                <blockquote key={r.name} className="py-7 first:pt-0 last:pb-0">
                  <p className="text-lg text-pretty">“{r.quote}”</p>
                  <footer className="mt-2 font-bold">{r.name}</footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <section id="tips" className="py-20 lg:py-28">
          <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="title">Come between October and March</h2>
              <p className="mt-5 max-w-[48ch]">The sea is calm and the days sit between 20°C and 30°C, which is ideal for beaches, ferries and diving. It&apos;s also the busiest time, so book early.</p>
              <ol aria-label="Best months to visit" className="mt-9 grid grid-cols-6 gap-2">
                {MONTHS.map((m, i) => {
                  const best = i < 3 || i > 8;
                  return (
                    <li key={m} className={`rounded-xl py-4 text-center font-display text-lg font-semibold ${best ? "bg-lagoon text-abyss" : "bg-foam text-ink/75"}`}>
                      <abbr title={m} className="no-underline">{m.slice(0, 3)}</abbr>
                      {best && <span className="sr-only"> (best time)</span>}
                    </li>
                  );
                })}
              </ol>
            </div>
            <div>
              <h2 className="mb-3 font-display text-2xl font-bold">Before you pack</h2>
              {FAQS.map((f, i) => (
                <details key={f.q} name="faq" open={i === 0} className="group border-b border-ink/20">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-bold hover:text-sea [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <Icon name="plus" className="shrink-0 text-ember transition-transform group-open:rotate-45" />
                  </summary>
                  <p className="max-w-[58ch] pb-6">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="plan" className="bg-sea text-white">
          <Wave className="-mt-px rotate-180 text-white" />
          <div className="wrap grid gap-12 pt-10 pb-20 lg:grid-cols-[5fr_7fr] lg:gap-20 lg:pt-12 lg:pb-28">
            <div>
              <h2 className="title">Tell us about your trip</h2>
              <p className="mt-5 max-w-[42ch] text-lg">We&apos;ll reply with a plan made for you. Changing it is free.</p>
              <ul className="mt-9 space-y-5 font-semibold">
                <li className="flex gap-4"><Icon name="phone" className="mt-1 shrink-0 text-sun" /><span><a className="hover:underline" href={PHONE_HREF}>{PHONE}</a><br /><a className="hover:underline" href={PHONE_2_HREF}>{PHONE_2}</a></span></li>
                <li className="flex gap-4"><Icon name="mail" className="mt-1 shrink-0 text-sun" /><span className="min-w-0 break-words"><a className="hover:underline" href={`mailto:${EMAIL}`}>{EMAIL}</a><br /><a className="hover:underline" href={`mailto:${EMAIL_2}`}>{EMAIL_2}</a></span></li>
                <li className="flex gap-4"><Icon name="pin" className="mt-1 shrink-0 text-sun" /><a className="max-w-[34ch] hover:underline" href={MAPS_HREF} target="_blank" rel="noopener">{ADDRESS}</a></li>
              </ul>
            </div>
            <Enquiry />
          </div>
        </section>
      </main>

      <footer className="bg-abyss pt-16 pb-28 text-white lg:pb-10">
        <div className="wrap">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
            <div>
              <Image src="/images/logo.png" alt="Andaman Tropico" width={900} height={509} sizes="220px" className="h-auto w-52 rounded-2xl bg-white p-4" />
            </div>
            <FooterList title="Explore" links={NAV} />
            <FooterList title="Packages" links={PACKAGES.map((p) => [p.type, "#packages"] as const)} />
            <FooterList title="Follow us" links={[["Facebook", "https://www.facebook.com/andamantropico"], ["Instagram", "https://www.instagram.com/andamantropico/"]]} />
          </div>
          <div className="mt-14 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-white/20 pt-6 text-[0.95rem] text-white/80">
            <p>© 2026 Andaman Tropico</p>
            <p>
              Radhanagar photo by <a className="underline" href="https://commons.wikimedia.org/wiki/File:Havelock_Island,_Radhanagar_Beach,_tropical_bliss,_Andaman_Islands.jpg" target="_blank" rel="noopener">Vyacheslav Argenberg</a>, <a className="underline" href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>, cropped and colour adjusted
            </p>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-3 bg-white p-3 shadow-[0_-8px_24px_-12px_#00263466] lg:hidden">
        <a href={PHONE_HREF} className="btn btn-deep"><Icon name="phone" /> Call us</a>
        <a href={HELLO} target="_blank" rel="noopener" className="btn btn-sun"><WhatsAppIcon /> WhatsApp</a>
      </div>
      <a href={HELLO} target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp" className="fixed right-6 bottom-6 z-30 hidden size-16 place-items-center rounded-full bg-[#1fa855] text-white shadow-xl transition-transform hover:scale-105 lg:grid">
        <WhatsAppIcon width={32} height={32} />
      </a>
    </>
  );
}

function FooterList({ title, links }: { title: string; links: readonly (readonly [string, string])[] }) {
  return (
    <div>
      <h2 className="mb-3 font-display text-lg font-semibold text-sun">{title}</h2>
      <ul>
        {links.map(([label, href]) => (
          <li key={label}><a href={href} className="inline-block py-1.5 hover:underline">{label}</a></li>
        ))}
      </ul>
    </div>
  );
}

const ZONE_LAYOUT: Record<number, { grid: string; card: string; sizes: string }> = {
  1: { grid: "", card: "h-72 lg:h-96", sizes: "(min-width: 1024px) 680px, 100vw" },
  3: { grid: "sm:grid-cols-3", card: "h-64 sm:h-80", sizes: "(min-width: 640px) 33vw, 100vw" },
  4: { grid: "grid-cols-2 lg:grid-cols-4", card: "h-64 sm:h-96", sizes: "(min-width: 1024px) 25vw, 50vw" },
};

function Zone({ zone, items }: (typeof ACTIVITIES)[number]) {
  const layout = ZONE_LAYOUT[items.length];
  return (
    <div>
      <h3 className="mb-5 font-display text-2xl font-semibold sm:text-3xl">{zone}</h3>
      <ul className={`grid gap-4 lg:gap-5 ${layout.grid}`}>
        {items.map((a) => (
          <li key={a.name}>
            <a
              href={whatsapp(`Hi Andaman Tropico! I'd like to book ${a.name}.`)}
              target="_blank"
              rel="noopener"
              className={`group relative block overflow-hidden rounded-3xl bg-deep text-white ${layout.card}`}
            >
              <Image src={`/images/${a.img}.jpg`} alt={a.alt} fill sizes={layout.sizes} className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 bg-linear-to-t from-abyss/90 via-abyss/15 via-55% to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-4 font-display text-xl leading-tight font-semibold sm:p-6 sm:text-2xl">
                {a.name}
                <span className="mt-0.5 block font-bold text-sun">₹{a.price}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
