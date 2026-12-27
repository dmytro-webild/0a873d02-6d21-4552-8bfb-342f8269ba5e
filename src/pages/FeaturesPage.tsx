import { useState } from "react";
import {
  Camera,
  Check,
  ClipboardCheck,
  CloudOff,
  Droplets,
  FileText,
  KeyRound,
  Lock,
  MapPin,
  Navigation,
  Package,
  RefreshCw,
  ShieldCheck,
  Wifi,
  Wrench,
  X,
} from "lucide-react";
import MakroTitle from "@/components/kit/MakroTitle";
import Reveal from "@/components/kit/Reveal";
import SmartLink from "@/components/kit/SmartLink";
import Media from "@/components/kit/Media";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";

const JUMP_LINKS = [
  { id: "offline-app", label: "Offline app" },
  { id: "daily-routes", label: "Daily routes" },
  { id: "stop-logs", label: "Stop logs & photos" },
  { id: "dosing-help", label: "Dosing help" },
  { id: "bids-repairs", label: "Repairs & bids" },
  { id: "visit-reports", label: "Visit reports" },
  { id: "parts-pricing", label: "Parts & pricing" },
  { id: "permissions", label: "Roles & permissions" },
];

type RoleKey = "owner" | "office" | "tech";

const PERMISSION_ROWS: { feature: string; owner: boolean; office: boolean; tech: boolean }[] = [
  { feature: "View assigned daily route & gate codes", owner: true, office: true, tech: true },
  { feature: "Log chemical readings, photos & notes", owner: true, office: true, tech: true },
  { feature: "Submit filter clean & repair bid requests", owner: true, office: true, tech: true },
  { feature: "Edit route order & reassign stops", owner: true, office: true, tech: false },
  { feature: "Manage customer billing & desktop records", owner: true, office: true, tech: false },
  { feature: "Approve large repair bids before sending", owner: true, office: false, tech: false },
  { feature: "Change parts markup & cost pricing", owner: true, office: false, tech: false },
  { feature: "Set team roles & permissions", owner: true, office: false, tech: false },
];

const SAMPLE_PARTS = [
  { name: "DE Filter Grid Set", category: "Filtration", unit: "Set", note: "Common seasonal replacement" },
  { name: "Shaft Seal Kit — Variable Speed", category: "Pumps", unit: "Each", note: "Ready for repair bids" },
  { name: "Salt Cell Cleaning Stand", category: "Sanitizing", unit: "Each", note: "Standard truck stock" },
  { name: "Diverter Valve O-Ring Pack", category: "Plumbing", unit: "Pack", note: "Quick add on stop logs" },
];

type ReadingLevel = "low" | "in-range" | "high";

const WATER_WASH =
  "https://img.b2bpic.net/free-photo/sunlight-surface-tranquil-underwater-color_1203-5650.jpg";

export default function FeaturesPage() {
  const [offlineMode, setOfflineMode] = useState(true);
  const [phLevel, setPhLevel] = useState<ReadingLevel>("high");
  const [clLevel, setClLevel] = useState<ReadingLevel>("low");
  const [activeRole, setActiveRole] = useState<RoleKey>("tech");

  const phStatus =
    phLevel === "low"
      ? { label: "Low — add pH increaser toward your target range", tone: "bg-[#fff4e5] text-[#8a4b00]" }
      : phLevel === "high"
        ? { label: "High — add acid to bring pH back into target range", tone: "bg-[#fff4e5] text-[#8a4b00]" }
        : { label: "In target range — no adjustment needed", tone: "bg-[#eaf7f0] text-[#17593a]" };

  const clStatus =
    clLevel === "low"
      ? { label: "Low — add sanitizer to reach your target range", tone: "bg-[#fff4e5] text-[#8a4b00]" }
      : clLevel === "high"
        ? { label: "High — hold dosing and retest next stop", tone: "bg-[#e8f4fc] text-deep" }
        : { label: "In target range — log reading and continue", tone: "bg-[#eaf7f0] text-[#17593a]" };

  return (
    <>
      <ScrollToneBackdrop />

      {/* Page Hero */}
      <section
        data-section="features-hero"
        className="relative isolate overflow-hidden pb-[clamp(3rem,6vw,5rem)] pt-[clamp(6.5rem,10vw,9rem)] text-foreground"
      >
        <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
          <p className="rounded-full bg-card px-4 py-1.5 text-[length:var(--text-label)] leading-[1.5] text-card-foreground shadow-[0_0.5rem_1.5rem_-0.75rem_color-mix(in_srgb,var(--deep)_18%,transparent)] ring-1 ring-border">
            Features
          </p>
          <MakroTitle
            tag="h1"
            immediate
            byLine
            text="Every tool a working pool crew actually needs."
            className="mt-5 max-w-[15ch] text-[length:var(--text-display)] leading-[1.12] tracking-[var(--heading-tracking)]"
          />
          <p className="mt-5 max-w-[38rem] text-balance text-[length:var(--text-body-lg)] leading-[1.55] text-muted-foreground">
            Built for small and mid-size pool service companies running 2 to 25 field techs — fast on a wet phone screen in the backyard, organized on the office desktop.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {JUMP_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="rounded-full bg-card px-3.5 py-1.5 text-[length:var(--text-small)] text-foreground ring-1 ring-border transition-colors hover:bg-deep hover:text-white hover:ring-deep"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Feature 1: Offline-first tech app */}
      <section id="offline-app" data-section="offline-app" className="scroll-mt-24 py-[clamp(3rem,5vw,4.5rem)]">
        <div className="mx-auto grid w-[var(--container)] grid-cols-1 items-center gap-[clamp(2rem,5vw,4.5rem)] lg:grid-cols-2">
          <Reveal className="flex flex-col items-start gap-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] text-secondary-foreground ring-1 ring-border">
              <CloudOff className="size-4 text-accent" strokeWidth={1.75} aria-hidden="true" />
              Offline Field App
            </span>
            <h2 className="text-[length:var(--text-h1)] leading-[1.15] tracking-[var(--heading-tracking)]">
              Tech phone app that works with no signal and syncs later.
            </h2>
            <p className="text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground">
              Block walls, metal gates, and edge-of-town backyards kill cell reception. ChlorDesk keeps the whole day’s route stored right on the phone so techs never wait for a spinner to finish a stop.
            </p>
            <ul className="mt-2 flex flex-col gap-2.5 text-[length:var(--text-body)] text-foreground">
              <li className="flex items-start gap-2.5">
                <Check className="mt-1 size-4 shrink-0 text-accent" strokeWidth={2} aria-hidden="true" />
                <span>Open stops, gate codes, and dosing notes with zero bars.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="mt-1 size-4 shrink-0 text-accent" strokeWidth={2} aria-hidden="true" />
                <span>Save chemical logs, photos, and repair requests right to the device.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="mt-1 size-4 shrink-0 text-accent" strokeWidth={2} aria-hidden="true" />
                <span>Queued stops automatically sync once connection comes back.</span>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.08} className="rounded-[var(--radius-card)] bg-card p-6 shadow-[0_1.5rem_3rem_-1.75rem_color-mix(in_srgb,var(--deep)_22%,transparent)] ring-1 ring-border sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
              <div>
                <p className="text-[length:var(--text-small)] text-muted-foreground">Connection preview</p>
                <p className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.2]">
                  {offlineMode ? "No signal mode" : "Back online"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOfflineMode((v) => !v)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-[length:var(--text-small)] font-medium transition-colors ${
                  offlineMode ? "bg-deep text-white" : "bg-background text-deep ring-1 ring-accent/35"
                }`}
              >
                {offlineMode ? <CloudOff className="size-4" aria-hidden="true" /> : <Wifi className="size-4" aria-hidden="true" />}
                {offlineMode ? "Simulate reconnect" : "Simulate dead zone"}
              </button>
            </div>

            <div className="mt-5 flex flex-col gap-3">
              {[
                { label: "E Bullard Ave", detail: "Readings and pool photo saved" },
                { label: "N Palm Ave", detail: "Chemicals added and filter check logged" },
                { label: "W Herndon Ave", detail: "Side gate note updated" },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between gap-3 rounded-[var(--radius-image)] bg-background px-4 py-3 ring-1 ring-border/70">
                  <div className="min-w-0">
                    <p className="truncate text-[length:var(--text-body)] font-medium text-foreground">{row.label}</p>
                    <p className="text-[length:var(--text-small)] text-muted-foreground">{row.detail}</p>
                  </div>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium ${
                      offlineMode ? "bg-[#e8f4fc] text-deep" : "bg-[#eaf7f0] text-[#17593a]"
                    }`}
                  >
                    {offlineMode ? (
                      <>
                        <CloudOff className="size-3.5" aria-hidden="true" />
                        Queued
                      </>
                    ) : (
                      <>
                        <RefreshCw className="size-3.5" aria-hidden="true" />
                        Synced
                      </>
                    )}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Feature 2: Daily routes */}
      <section id="daily-routes" data-section="daily-routes" className="scroll-mt-24 py-[clamp(3rem,5vw,4.5rem)]">
        <div className="mx-auto grid w-[var(--container)] grid-cols-1 items-center gap-[clamp(2rem,5vw,4.5rem)] lg:grid-cols-2">
          <Reveal className="order-2 rounded-[var(--radius-card)] bg-card p-6 ring-1 ring-border sm:p-8 lg:order-1">
            <div className="flex flex-col gap-3">
              {[
                { label: "First", addr: "E Bullard Ave", code: "Gate code saved", note: "East side wooden gate", done: true },
                { label: "Next", addr: "N Palm Ave", code: "Gate code saved", note: "Dog stays indoors", done: false },
                { label: "Later", addr: "W Herndon Ave", code: "Open latch", note: "Filter pad behind shed", done: false },
              ].map((s, idx) => (
                <div
                  key={s.addr}
                  className={`flex items-center gap-4 rounded-[var(--radius-image)] p-4 ring-1 ${
                    idx === 1 ? "bg-[#f0f7ff] ring-accent/40" : "bg-background ring-border/70"
                  }`}
                >
                  <span
                    className={`flex size-8 shrink-0 items-center justify-center rounded-full ${
                      s.done ? "bg-accent text-white" : idx === 1 ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground ring-1 ring-border"
                    }`}
                    aria-label={s.label}
                  >
                    {s.done ? (
                      <Check className="size-4" strokeWidth={2.5} aria-hidden="true" />
                    ) : (
                      <span className={`size-2 rounded-full ${idx === 1 ? "bg-white" : "bg-muted-foreground/50"}`} aria-hidden="true" />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[length:var(--text-body)] font-medium text-foreground">{s.addr}</p>
                    <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[length:var(--text-small)] text-muted-foreground">
                      <span className="inline-flex items-center gap-1 font-medium text-deep">
                        <KeyRound className="size-3.5" aria-hidden="true" />
                        {s.code}
                      </span>
                      <span>·</span>
                      <span>{s.note}</span>
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-card px-2.5 py-1 text-[12px] text-deep ring-1 ring-border">
                    <Navigation className="size-3" aria-hidden="true" />
                    Go
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="order-1 flex flex-col items-start gap-4 lg:order-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] text-secondary-foreground ring-1 ring-border">
              <MapPin className="size-4 text-accent" strokeWidth={1.75} aria-hidden="true" />
              Daily Routes
            </span>
            <h2 className="text-[length:var(--text-h1)] leading-[1.15] tracking-[var(--heading-tracking)]">
              Daily routes with stop order, gate codes, and directions.
            </h2>
            <p className="text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground">
              Every tech starts the morning knowing the exact order of their pools. Gate codes, backyard access notes, dog warnings, and one-tap directions live right on the stop card — so nobody calls the office asking for a keypad code.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Feature 3: Readings, chemicals, photos, notes */}
      <section id="stop-logs" data-section="stop-logs" className="scroll-mt-24 py-[clamp(3rem,5vw,4.5rem)]">
        <div className="mx-auto grid w-[var(--container)] grid-cols-1 items-center gap-[clamp(2rem,5vw,4.5rem)] lg:grid-cols-2">
          <Reveal className="flex flex-col items-start gap-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] text-secondary-foreground ring-1 ring-border">
              <Camera className="size-4 text-accent" strokeWidth={1.75} aria-hidden="true" />
              Every Stop
            </span>
            <h2 className="text-[length:var(--text-h1)] leading-[1.15] tracking-[var(--heading-tracking)]">
              Chemical readings, chemicals added, photos, and notes.
            </h2>
            <p className="text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground">
              Build a clean service history for every pool on your route. Record test readings, exactly what went into the water, quick photos of the finished pool or equipment pad, and internal notes for whoever covers the route next week.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="overflow-hidden rounded-[var(--radius-card)] bg-card p-3 ring-1 ring-border">
            <div className="aspect-[16/10] overflow-hidden rounded-[var(--radius-image)]">
              <Media
                src="https://img.b2bpic.net/free-photo/swimming-pool_74190-6507.jpg"
                alt="Swimming pool"
                className="size-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-4">
              {[
                { k: "Readings", v: "pH · Cl · Alk" },
                { k: "Added", v: "Exact doses" },
                { k: "Photos", v: "Pool & gear" },
                { k: "Notes", v: "Gate & tips" },
              ].map((cell) => (
                <div key={cell.k} className="rounded-xl bg-background px-3 py-2.5 ring-1 ring-border/70">
                  <p className="text-[length:var(--text-small)] text-muted-foreground">{cell.k}</p>
                  <p className="text-[length:var(--text-body)] font-medium text-foreground">{cell.v}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Feature 4: Interactive Dosing Help (deep pool-water glass band) */}
      <section id="dosing-help" data-section="dosing-help" data-tone="deep" className="scroll-mt-24 py-[calc(var(--section-space)/2)]">
        <div className="relative isolate mx-[var(--panel-inset)] overflow-hidden rounded-[var(--radius-card)] bg-deep py-[clamp(3.5rem,6vw,5.5rem)] text-white">
          <Media
            src={WATER_WASH}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute inset-0 -z-2 size-full scale-125 object-cover opacity-45 blur-[28px]"
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-1 bg-linear-to-b from-black/45 via-deep/65 to-black/55" />

          <div className="mx-auto grid w-[var(--container)] grid-cols-1 items-center gap-[clamp(2rem,5vw,4rem)] lg:grid-cols-2">
            <Reveal className="flex flex-col items-start gap-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-[length:var(--text-label)] text-white ring-1 ring-white/25">
                <Droplets className="size-4" strokeWidth={1.75} aria-hidden="true" />
                Dosing Help
              </span>
              <h2 className="text-[length:var(--text-h1)] leading-[1.15] tracking-[var(--heading-tracking)] text-white">
                Dosing help with target ranges built in.
              </h2>
              <p className="text-[length:var(--text-body-lg)] leading-[1.6] text-white/80">
                Help newer techs avoid guesswork during hot summer weeks. ChlorDesk flags out-of-range readings and keeps your target ranges visible right where readings are entered.
              </p>
              <p className="text-[length:var(--text-small)] text-white/60">
                Pick a reading status to preview how plain-language dosing guidance appears poolside.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="rounded-[var(--radius-card)] bg-card p-6 text-card-foreground shadow-[0_2rem_4rem_-1.5rem_rgba(0,12,28,0.5)] sm:p-8">
              <h3 className="text-[length:calc(var(--text-h3)*0.85)] leading-[1.25]">Target-range feedback preview</h3>

              <div className="mt-6 flex flex-col gap-5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[length:var(--text-body)] font-medium">pH reading</p>
                    <div className="flex items-center gap-1.5" role="group" aria-label="pH reading status">
                      {(
                        [
                          { id: "low", label: "Low" },
                          { id: "in-range", label: "In range" },
                          { id: "high", label: "High" },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setPhLevel(opt.id)}
                          aria-pressed={phLevel === opt.id}
                          className={`cursor-pointer rounded-full px-3 py-1 text-[length:var(--text-small)] font-medium transition-colors ${
                            phLevel === opt.id
                              ? "bg-primary text-primary-foreground"
                              : "bg-background text-foreground ring-1 ring-border hover:bg-muted"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <p className={`mt-3 inline-flex rounded-full px-3 py-1 text-[length:var(--text-small)] font-medium ${phStatus.tone}`}>
                    {phStatus.label}
                  </p>
                </div>

                <div className="border-t border-border pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[length:var(--text-body)] font-medium">Free chlorine</p>
                    <div className="flex items-center gap-1.5" role="group" aria-label="Free chlorine status">
                      {(
                        [
                          { id: "low", label: "Low" },
                          { id: "in-range", label: "In range" },
                          { id: "high", label: "High" },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setClLevel(opt.id)}
                          aria-pressed={clLevel === opt.id}
                          className={`cursor-pointer rounded-full px-3 py-1 text-[length:var(--text-small)] font-medium transition-colors ${
                            clLevel === opt.id
                              ? "bg-primary text-primary-foreground"
                              : "bg-background text-foreground ring-1 ring-border hover:bg-muted"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <p className={`mt-3 inline-flex rounded-full px-3 py-1 text-[length:var(--text-small)] font-medium ${clStatus.tone}`}>
                    {clStatus.label}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Feature 5: Filter cleans, repairs, bids & owner approval */}
      <section id="bids-repairs" data-section="bids-repairs" className="scroll-mt-24 py-[clamp(3rem,5vw,4.5rem)]">
        <div className="mx-auto grid w-[var(--container)] grid-cols-1 items-center gap-[clamp(2rem,5vw,4.5rem)] lg:grid-cols-2">
          <Reveal className="flex flex-col items-start gap-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] text-secondary-foreground ring-1 ring-border">
              <Wrench className="size-4 text-accent" strokeWidth={1.75} aria-hidden="true" />
              Repairs & Bids
            </span>
            <h2 className="text-[length:var(--text-h1)] leading-[1.15] tracking-[var(--heading-tracking)]">
              Filter cleans, repairs, and bids — with owner approval for big bids.
            </h2>
            <p className="text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground">
              When a tech spots a cracked manifold, torn DE grid, or leaking pump seal, they log the photo and build the quote right from the field. Larger bids pause for owner sign-off before reaching the customer — so nothing expensive goes out unchecked.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="flex flex-col gap-3 rounded-[var(--radius-card)] bg-card p-6 ring-1 ring-border sm:p-8">
            <p className="text-[length:var(--text-small)] font-medium text-muted-foreground">Bid workflow</p>
            {[
              { step: "Tech logs issue", detail: "Snaps photo of torn filter grid & attaches part", status: "Field" },
              { step: "Owner reviews bid", detail: "Big-ticket quotes wait for owner approval", status: "Approval" },
              { step: "Ready for customer", detail: "Sent cleanly once approved by the owner", status: "Approved" },
            ].map((item, idx) => (
              <div key={item.step} className="flex items-start justify-between gap-4 rounded-[var(--radius-image)] bg-background p-4 ring-1 ring-border/70">
                <div className="min-w-0">
                  <p className="text-[length:var(--text-body)] font-medium text-foreground">{item.step}</p>
                  <p className="mt-0.5 text-[length:var(--text-small)] text-muted-foreground">{item.detail}</p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-[12px] font-medium ${
                    idx === 2 ? "bg-[#eaf7f0] text-[#17593a]" : idx === 1 ? "bg-[#fff4e5] text-[#8a4b00]" : "bg-[#e8f4fc] text-deep"
                  }`}
                >
                  {item.status}
                </span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Feature 6 & 7: Visit Reports + Parts List & Pricing */}
      <section className="py-[clamp(2.5rem,5vw,4.5rem)]">
        <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-[var(--gap)] lg:grid-cols-2">
          <Reveal id="visit-reports" className="scroll-mt-24 flex flex-col gap-5 rounded-[var(--radius-card)] bg-card p-[clamp(1.75rem,3vw,2.5rem)] ring-1 ring-border">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-background px-3.5 py-1 text-[length:var(--text-label)] text-foreground ring-1 ring-border">
              <FileText className="size-4 text-accent" strokeWidth={1.75} aria-hidden="true" />
              Visit Reports
            </span>
            <h2 className="text-[length:var(--text-h2)] leading-[1.2] tracking-[var(--heading-tracking)]">
              Customer visit reports
            </h2>
            <p className="text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground">
              Send homeowners a clean summary after every stop showing their water readings, chemicals added, checklist items, technician notes, and finish photo — without chasing paperwork at night.
            </p>
            <div className="mt-auto rounded-[var(--radius-image)] bg-background p-4 ring-1 ring-border/80">
              <div className="flex items-center justify-between border-b border-border pb-2.5">
                <p className="text-[length:var(--text-body)] font-medium">Weekly Service Summary</p>
                <ClipboardCheck className="size-4 text-accent" aria-hidden="true" />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-[length:var(--text-small)] text-muted-foreground">
                <span>pH & Chlorine readings</span>
                <span className="text-right font-medium text-foreground">Included</span>
                <span>Chemicals added</span>
                <span className="text-right font-medium text-foreground">Included</span>
                <span>Finished pool photo</span>
                <span className="text-right font-medium text-foreground">Included</span>
                <span>Tech notes</span>
                <span className="text-right font-medium text-foreground">Included</span>
              </div>
            </div>
          </Reveal>

          <Reveal id="parts-pricing" delay={0.08} className="scroll-mt-24 flex flex-col gap-5 rounded-[var(--radius-card)] bg-card p-[clamp(1.75rem,3vw,2.5rem)] ring-1 ring-border">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-background px-3.5 py-1 text-[length:var(--text-label)] text-foreground ring-1 ring-border">
              <Package className="size-4 text-accent" strokeWidth={1.75} aria-hidden="true" />
              Parts & Pricing
            </span>
            <h2 className="text-[length:var(--text-h2)] leading-[1.2] tracking-[var(--heading-tracking)]">
              Parts list and pricing
            </h2>
            <p className="text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground">
              Keep your commonly used filters, seals, valves, and salt parts organized in one catalog with your company pricing so techs quote consistently instead of guessing from memory.
            </p>
            <div className="mt-auto flex flex-col gap-2">
              {SAMPLE_PARTS.map((part) => (
                <div key={part.name} className="flex items-center justify-between gap-3 rounded-xl bg-background px-3.5 py-2.5 ring-1 ring-border/70">
                  <div className="min-w-0">
                    <p className="truncate text-[length:var(--text-body)] font-medium text-foreground">{part.name}</p>
                    <p className="text-[length:var(--text-small)] text-muted-foreground">{part.category} · {part.note}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-card px-2.5 py-0.5 text-[12px] text-deep ring-1 ring-border">
                    {part.unit}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Feature 8: Roles and permissions */}
      <section id="permissions" data-section="permissions" className="scroll-mt-24 py-[clamp(3rem,6vw,5rem)]">
        <div className="mx-auto w-[var(--container)]">
          <Reveal className="mx-auto flex max-w-[44rem] flex-col items-center gap-4 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] text-secondary-foreground ring-1 ring-border">
              <ShieldCheck className="size-4 text-accent" strokeWidth={1.75} aria-hidden="true" />
              Roles & Permissions
            </span>
            <h2 className="text-[length:var(--text-h1)] leading-[1.15] tracking-[var(--heading-tracking)]">
              Each tech sees only what they need.
            </h2>
            <p className="max-w-[36rem] text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground">
              Keep your pricing, customer list, and big-bid approvals locked down while giving field techs everything required to run their route fast.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="mt-10 overflow-hidden rounded-[var(--radius-card)] bg-card ring-1 ring-border">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-background/60 px-5 py-4 sm:hidden">
              <span className="text-[length:var(--text-small)] font-medium text-muted-foreground">Preview role</span>
              <div className="flex items-center gap-1.5">
                {(["owner", "office", "tech"] as RoleKey[]).map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setActiveRole(role)}
                    className={`cursor-pointer rounded-full px-3 py-1 text-[12px] font-medium capitalize transition-colors ${
                      activeRole === role ? "bg-primary text-primary-foreground" : "bg-card text-foreground ring-1 ring-border"
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>

            <div className="hidden grid-cols-[minmax(0,1fr)_7rem_7rem_7rem] items-center gap-4 border-b border-border bg-background/60 px-6 py-3.5 text-[length:var(--text-small)] font-medium text-muted-foreground sm:grid">
              <span>Capability</span>
              <span className="text-center">Owner</span>
              <span className="text-center">Office</span>
              <span className="text-center">Field Tech</span>
            </div>

            <ul className="divide-y divide-border">
              {PERMISSION_ROWS.map((row) => (
                <li
                  key={row.feature}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-4 sm:grid-cols-[minmax(0,1fr)_7rem_7rem_7rem] sm:px-6"
                >
                  <div className="flex items-center gap-2.5 text-[length:var(--text-body)] text-foreground">
                    <Lock className="size-3.5 shrink-0 text-muted-foreground" strokeWidth={1.75} aria-hidden="true" />
                    <span>{row.feature}</span>
                  </div>

                  {/* Mobile selected role */}
                  <div className="sm:hidden">
                    {row[activeRole] ? (
                      <span className="inline-flex size-7 items-center justify-center rounded-full bg-[#eaf7f0] text-[#17593a]" aria-label="Included">
                        <Check className="size-4" strokeWidth={2.5} aria-hidden="true" />
                      </span>
                    ) : (
                      <span className="inline-flex size-7 items-center justify-center rounded-full bg-background text-muted-foreground ring-1 ring-border" aria-label="Restricted">
                        <X className="size-4" strokeWidth={2} aria-hidden="true" />
                      </span>
                    )}
                  </div>

                  {/* Desktop columns */}
                  {(["owner", "office", "tech"] as RoleKey[]).map((role) => (
                    <div key={role} className="hidden justify-center sm:flex">
                      {row[role] ? (
                        <span className="inline-flex size-7 items-center justify-center rounded-full bg-[#eaf7f0] text-[#17593a]" aria-label={`${role}: allowed`}>
                          <Check className="size-4" strokeWidth={2.5} aria-hidden="true" />
                        </span>
                      ) : (
                        <span className="inline-flex size-7 items-center justify-center rounded-full bg-background text-muted-foreground ring-1 ring-border" aria-label={`${role}: restricted`}>
                          <X className="size-3.5" strokeWidth={2} aria-hidden="true" />
                        </span>
                      )}
                    </div>
                  ))}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-[clamp(2rem,4vw,3.5rem)]">
        <div className="mx-auto w-[var(--container)]">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[var(--radius-card)] bg-deep p-[clamp(2rem,4vw,3.25rem)] text-white lg:flex-row lg:items-center">
            <div className="max-w-[36rem]">
              <h2 className="text-[length:var(--text-h2)] leading-[1.2] tracking-[var(--heading-tracking)] text-white">
                Ready to see it on your routes?
              </h2>
              <p className="mt-2.5 text-[length:var(--text-body-lg)] leading-[1.55] text-white/80">
                Join the early access list or check our straightforward pricing per field tech.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <SmartLink href="/contact" className="btn-primary btn-lime">
                Join the early access list
              </SmartLink>
              <SmartLink href="/pricing" className="btn-secondary">
                See pricing
              </SmartLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
