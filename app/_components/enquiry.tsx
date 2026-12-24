"use client";

import type { FormEvent } from "react";
import { EMAIL, MONTHS, PACKAGES, whatsapp } from "./data";
import { WhatsAppIcon } from "./icons";
import { Select } from "./quick-plan";

export function Enquiry() {
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = [
      "Hi Andaman Tropico! I'd like to plan a trip.",
      `Name: ${f.get("name")}`,
      `Phone: ${f.get("phone")}`,
      `Trip type: ${f.get("type")}`,
      `Month: ${f.get("month") || "Flexible"}`,
      f.get("message") && `Notes: ${f.get("message")}`,
    ]
      .filter(Boolean)
      .join("\n");

    const byEmail = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "email";
    if (byEmail) {
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Andaman trip enquiry")}&body=${encodeURIComponent(text)}`;
    } else {
      window.open(whatsapp(text), "_blank", "noopener");
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-5 rounded-[2rem] bg-white p-6 text-ink sm:grid-cols-2 sm:p-9">
      <div>
        <label htmlFor="name" className="mb-1.5 block text-[0.95rem] font-semibold">Your name</label>
        <input id="name" name="name" required autoComplete="name" className="field" />
      </div>
      <div>
        <label htmlFor="phone" className="mb-1.5 block text-[0.95rem] font-semibold">Phone number</label>
        <input id="phone" name="phone" type="tel" required autoComplete="tel" pattern="[+0-9 \-]{8,18}" title="Digits only, with country code if outside India" className="field" />
      </div>
      <Select id="type" name="type" label="Trip type" options={PACKAGES.map((p) => p.type)} />
      <Select id="month" name="month" label="Travel month" options={MONTHS} empty="I'm flexible" />
      <div className="sm:col-span-2">
        <label htmlFor="message" className="mb-1.5 block text-[0.95rem] font-semibold">Anything we should know? (optional)</label>
        <textarea id="message" name="message" rows={3} placeholder="How many people, places you want to see, your budget" className="field placeholder:text-ink/60" />
      </div>
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <button type="submit" value="whatsapp" className="btn btn-sun grow"><WhatsAppIcon /> Send on WhatsApp</button>
        <button type="submit" value="email" className="btn grow bg-foam hover:bg-[#c5edef]">Send by email</button>
      </div>
    </form>
  );
}
