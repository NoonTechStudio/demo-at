"use client";

import type { FormEvent } from "react";
import { MONTHS, PACKAGES, STAYS, whatsapp } from "./data";
import { WhatsAppIcon } from "./icons";

export function QuickPlan() {
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const month = f.get("month");
    window.open(
      whatsapp(
        `Hi Andaman Tropico! I'd like a plan for a ${String(f.get("type")).toLowerCase()} trip, ${f.get("stay")}${month ? `, in ${month}` : ""}.`,
      ),
      "_blank",
      "noopener",
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-4 rounded-3xl bg-white p-5 shadow-[0_24px_50px_-24px_#002634b3] sm:grid-cols-3 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end lg:p-6">
      <Select id="quick-type" name="type" label="Trip type" options={PACKAGES.map((p) => p.type)} />
      <Select id="quick-stay" name="stay" label="Length of stay" options={STAYS} />
      <Select id="quick-month" name="month" label="Travel month" options={MONTHS} empty="I'm flexible" />
      <button type="submit" className="btn btn-sun min-h-[3.1rem] sm:col-span-3 lg:col-span-1">
        <WhatsAppIcon /> Get a free plan
      </button>
    </form>
  );
}

export function Select({ id, name, label, options, empty }: { id: string; name: string; label: string; options: string[]; empty?: string }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[0.95rem] font-semibold">{label}</label>
      <select id={id} name={name} className="field">
        {empty && <option value="">{empty}</option>}
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </div>
  );
}
