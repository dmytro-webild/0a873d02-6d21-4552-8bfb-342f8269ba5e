import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Camera,
  Check,
  CheckCircle2,
  ChevronRight,
  CloudOff,
  Droplets,
  KeyRound,
  MapPin,
  Navigation,
  RefreshCw,
  Wifi,
} from "lucide-react";
import Media from "@/components/kit/Media";

type StopStatus = "done" | "active" | "upcoming";

type RouteStop = {
  id: string;
  address: string;
  neighborhood: string;
  gateNote: string;
  statusNote: string;
  serviceType: string;
  phStatus: string;
  chlorineStatus: string;
  alkalinityStatus: string;
  dosingNote: string;
  addedChemical: string;
  poolNote: string;
  checklist: string[];
  initialStatus: StopStatus;
};

const SAMPLE_STOPS: RouteStop[] = [
  {
    id: "bullard",
    address: "E Bullard Ave",
    neighborhood: "Northeast Fresno",
    gateNote: "Gate code saved",
    statusNote: "Finished",
    serviceType: "Weekly Service",
    phStatus: "In range",
    chlorineStatus: "In range",
    alkalinityStatus: "In range",
    dosingNote: "In target range",
    addedChemical: "Liquid chlorine logged",
    poolNote: "Cleared skimmer basket, brushed steps.",
    checklist: ["Skim surface", "Brush walls & steps", "Empty baskets", "Log photo"],
    initialStatus: "done",
  },
  {
    id: "palm",
    address: "N Palm Ave",
    neighborhood: "Old Fig Garden",
    gateNote: "Gate code saved",
    statusNote: "Next stop",
    serviceType: "Weekly + Filter Check",
    phStatus: "High",
    chlorineStatus: "Low",
    alkalinityStatus: "In range",
    dosingNote: "Add acid & chlorine",
    addedChemical: "Acid & chlorine logged",
    poolNote: "Side gate latches tight. Dog stays inside.",
    checklist: ["Test water", "Check filter pressure", "Dose chemicals", "Send report"],
    initialStatus: "active",
  },
  {
    id: "herndon",
    address: "W Herndon Ave",
    neighborhood: "Northwest Fresno",
    gateNote: "Open latch",
    statusNote: "Upcoming",
    serviceType: "Weekly Service",
    phStatus: "In range",
    chlorineStatus: "In range",
    alkalinityStatus: "In range",
    dosingNote: "In target range",
    addedChemical: "Floater tablets checked",
    poolNote: "Check salt cell display before leaving.",
    checklist: ["Skim surface", "Empty baskets", "Inspect salt cell", "Log photo"],
    initialStatus: "upcoming",
  },
  {
    id: "nees",
    address: "E Nees Ave",
    neighborhood: "Woodward Park",
    gateNote: "Gate code saved",
    statusNote: "Later stop",
    serviceType: "Filter Clean Bid",
    phStatus: "In range",
    chlorineStatus: "In range",
    alkalinityStatus: "In range",
    dosingNote: "In target range",
    addedChemical: "No adjustment needed",
    poolNote: "Snap grid photo for owner bid approval.",
    checklist: ["Test water", "Photo filter grids", "Attach parts quote", "Mark done"],
    initialStatus: "upcoming",
  },
];

const WATER_BACKDROP =
  "https://img.b2bpic.net/free-photo/sunlight-surface-tranquil-underwater-color_1203-5650.jpg";

export default function TodayRoutePhoneMockup() {
  const reduce = useReducedMotion();
  const [offline, setOffline] = useState(true);
  const [selectedId, setSelectedId] = useState<string>("palm");
  const [doneIds, setDoneIds] = useState<string[]>(["bullard"]);
  const [syncedNotice, setSyncedNotice] = useState(false);

  const selectedStop = SAMPLE_STOPS.find((stop) => stop.id === selectedId) ?? SAMPLE_STOPS[1];
  const completedCount = doneIds.length;

  const toggleOffline = () => {
    setOffline((prev) => {
      const next = !prev;
      if (!next) {
        setSyncedNotice(true);
        window.setTimeout(() => setSyncedNotice(false), 1800);
      }
      return next;
    });
  };

  const toggleStopDone = (id: string) => {
    setDoneIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const isDone = doneIds.includes(selectedStop.id);

  return (
    <div className="relative isolate overflow-hidden rounded-[var(--radius-image)] bg-deep px-[clamp(1.25rem,3vw,3rem)] py-[clamp(2rem,4vw,3.5rem)] text-white">
      <Media
        src={WATER_BACKDROP}
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="async"
        className="pointer-events-none absolute inset-0 -z-2 size-full scale-110 object-cover opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-1 bg-[radial-gradient(60%_65%_at_75%_30%,color-mix(in_srgb,var(--accent)_48%,transparent),transparent_70%),linear-gradient(135deg,color-mix(in_srgb,var(--deep)_88%,transparent)_0%,color-mix(in_srgb,var(--deep)_58%,transparent)_55%,color-mix(in_srgb,var(--primary)_78%,transparent)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[12%] -top-[28%] -z-1 size-[24rem] rounded-full bg-white/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[20%] right-[10%] -z-1 size-[20rem] rounded-full bg-accent/35 blur-3xl"
      />

      <div className="mx-auto grid max-w-[66rem] grid-cols-1 items-center gap-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-[minmax(0,1fr)_auto]">
        <div className="flex flex-col items-start gap-5 text-left">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/14 px-3.5 py-1.5 text-[length:var(--text-label)] text-white ring-1 ring-white/25 backdrop-blur-md">
            <Droplets className="size-4 text-white" strokeWidth={1.75} aria-hidden="true" />
            <span>Interactive route screen preview</span>
          </div>

          <h2 className="max-w-[14ch] text-[length:var(--text-h1)] leading-[1.1] tracking-[var(--heading-tracking)] text-white">
            Your tech’s whole day in one clear screen.
          </h2>

          <p className="max-w-[30rem] text-[length:var(--text-body-lg)] leading-[1.55] text-white/82">
            Stop order, gate codes, directions, water chemistry, and dosing notes stay ready even when a backyard kills cell service. Tap a stop on the phone or toggle offline mode to see how it works.
          </p>

          <div className="grid w-full max-w-[30rem] grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-[var(--radius-image)] bg-white/12 p-3.5 ring-1 ring-white/20 backdrop-blur-md">
              <CloudOff className="mt-0.5 size-4 shrink-0 text-white" strokeWidth={1.75} aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-[length:var(--text-body)] font-medium leading-[1.3] text-white">Works with no signal</p>
                <p className="mt-0.5 text-[length:var(--text-small)] leading-[1.4] text-white/75">Saves locally and syncs later.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-[var(--radius-image)] bg-white/12 p-3.5 ring-1 ring-white/20 backdrop-blur-md">
              <KeyRound className="mt-0.5 size-4 shrink-0 text-white" strokeWidth={1.75} aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-[length:var(--text-body)] font-medium leading-[1.3] text-white">Gate codes & directions</p>
                <p className="mt-0.5 text-[length:var(--text-small)] leading-[1.4] text-white/75">No texting the office mid-route.</p>
              </div>
            </div>
          </div>

          <p className="text-[length:var(--text-small)] leading-[1.5] text-white/65">
            Preview of a tech’s daily route screen.
          </p>
        </div>

        <div className="mx-auto w-full max-w-[21.5rem] lg:mx-0">
          <div className="relative rounded-[2.6rem] bg-[#132231] p-[10px] shadow-[0_2.5rem_5rem_-1.5rem_rgba(0,12,28,0.68),inset_0_1px_1px_rgba(255,255,255,0.28)] ring-1 ring-white/25">
            <div className="overflow-hidden rounded-[2rem] bg-background text-foreground">
              {/* Phone status bar */}
              <div className="flex items-center justify-between bg-card px-5 pb-2 pt-3 text-[11px] font-medium text-foreground">
                <span className="text-muted-foreground">ChlorDesk</span>
                <div aria-hidden="true" className="h-[18px] w-[72px] rounded-full bg-[#132231]" />
                <button
                  type="button"
                  onClick={toggleOffline}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-background px-2 py-0.5 text-[10px] font-medium text-foreground ring-1 ring-border transition-colors hover:bg-muted"
                  title="Toggle offline preview"
                >
                  {offline ? (
                    <>
                      <CloudOff className="size-3 text-deep" strokeWidth={2} aria-hidden="true" />
                      <span>Offline</span>
                    </>
                  ) : (
                    <>
                      <Wifi className="size-3 text-accent" strokeWidth={2} aria-hidden="true" />
                      <span>Online</span>
                    </>
                  )}
                </button>
              </div>

              {/* Today Header */}
              <div className="border-b border-border bg-card px-4 pb-3 pt-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-muted-foreground">
                      Daily route
                    </p>
                    <h3 className="font-[family-name:var(--font-heading)] text-[1.45rem] leading-[1.15] tracking-[-0.03em] text-foreground">
                      Today
                    </h3>
                  </div>
                  <div className="rounded-full bg-background px-2.5 py-1 text-[11px] font-medium text-foreground ring-1 ring-border">
                    {completedCount === SAMPLE_STOPS.length ? "Route complete" : "In progress"}
                  </div>
                </div>

                {/* Offline sync bar */}
                <button
                  type="button"
                  onClick={toggleOffline}
                  className={`mt-2.5 flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-left text-[11px] transition-colors ${
                    offline
                      ? "bg-[#e8f4fc] text-deep ring-1 ring-accent/25"
                      : "bg-[#eaf7f0] text-[#17593a] ring-1 ring-[#17593a]/20"
                  }`}
                >
                  <span className="flex items-center gap-1.5 font-medium">
                    {offline ? (
                      <CloudOff className="size-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                    ) : (
                      <RefreshCw className="size-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                    )}
                    {offline
                      ? "No signal — changes saved locally"
                      : syncedNotice
                        ? "Queued stops synced just now"
                        : "Connected — all stops synced"}
                  </span>
                  <span className="shrink-0 opacity-75">{offline ? "Tap to sync" : "OK"}</span>
                </button>
              </div>

              {/* Stop list */}
              <div className="flex flex-col gap-1.5 p-3">
                {SAMPLE_STOPS.map((stop) => {
                  const done = doneIds.includes(stop.id);
                  const active = stop.id === selectedStop.id;
                  return (
                    <button
                      key={stop.id}
                      type="button"
                      onClick={() => setSelectedId(stop.id)}
                      className={`flex w-full cursor-pointer items-center gap-2.5 rounded-2xl px-2.5 py-2 text-left transition-colors ${
                        active
                          ? "bg-card shadow-[0_6px_18px_-8px_rgba(0,90,158,0.28)] ring-1 ring-accent/45"
                          : "bg-card/70 hover:bg-card ring-1 ring-border/70"
                      }`}
                    >
                      <span
                        className={`flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${
                          done
                            ? "bg-accent text-white"
                            : active
                              ? "bg-primary text-primary-foreground"
                              : "bg-background text-muted-foreground ring-1 ring-border"
                        }`}
                      >
                        {done ? (
                          <Check className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
                        ) : (
                          <span className={`size-2 rounded-full ${active ? "bg-white" : "bg-muted-foreground/50"}`} aria-hidden="true" />
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className={`truncate text-[12.5px] font-medium leading-[1.25] ${done ? "text-muted-foreground line-through" : "text-foreground"}`}>
                          {stop.address}
                        </p>
                        <div className="mt-0.5 flex items-center gap-2 text-[10.5px] text-muted-foreground">
                          <span className="inline-flex items-center gap-0.5 font-medium text-deep">
                            <KeyRound className="size-2.5" strokeWidth={2} aria-hidden="true" />
                            {stop.gateNote}
                          </span>
                          <span>·</span>
                          <span className="truncate">{stop.serviceType}</span>
                        </div>
                      </div>
                      <ChevronRight
                        className={`size-3.5 shrink-0 transition-transform ${active ? "rotate-90 text-accent" : "text-muted-foreground"}`}
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>

              {/* Selected stop detail card */}
              <div className="px-3 pb-3">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedStop.id}
                    initial={reduce ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.22 }}
                    className="rounded-2xl bg-card p-3 ring-1 ring-border"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-semibold leading-[1.25] text-foreground">
                          {selectedStop.address}
                        </p>
                        <p className="mt-0.5 flex items-center gap-1 text-[10.5px] text-muted-foreground">
                          <MapPin className="size-3 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                          {selectedStop.neighborhood} · {isDone ? "Finished" : selectedStop.statusNote}
                        </p>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-background px-2 py-0.5 text-[10px] font-medium text-deep ring-1 ring-border">
                        <Navigation className="size-2.5" strokeWidth={2} aria-hidden="true" />
                        Directions
                      </span>
                    </div>

                    {/* Readings grid */}
                    <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                      <div className="rounded-xl bg-background px-2 py-1.5 text-center ring-1 ring-border/70">
                        <p className="text-[9.5px] text-muted-foreground">pH</p>
                        <p className="text-[11.5px] font-semibold text-foreground">{selectedStop.phStatus}</p>
                        <p className="text-[9px] text-muted-foreground">Target check</p>
                      </div>
                      <div className="rounded-xl bg-background px-2 py-1.5 text-center ring-1 ring-border/70">
                        <p className="text-[9.5px] text-muted-foreground">Free Cl</p>
                        <p className="text-[11.5px] font-semibold text-foreground">{selectedStop.chlorineStatus}</p>
                        <p className="text-[9px] text-muted-foreground">Target check</p>
                      </div>
                      <div className="rounded-xl bg-background px-2 py-1.5 text-center ring-1 ring-border/70">
                        <p className="text-[9.5px] text-muted-foreground">Alk</p>
                        <p className="text-[11.5px] font-semibold text-foreground">{selectedStop.alkalinityStatus}</p>
                        <p className="text-[9px] text-muted-foreground">Target check</p>
                      </div>
                    </div>

                    {/* Chemical added & note */}
                    <div className="mt-2 rounded-xl bg-[#f0f7ff] px-2.5 py-2 text-[10.5px] leading-[1.35]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-deep">{selectedStop.dosingNote}</span>
                        <span className="inline-flex items-center gap-1 text-muted-foreground">
                          <Camera className="size-3" strokeWidth={1.75} aria-hidden="true" />
                          Photo
                        </span>
                      </div>
                      <p className="mt-0.5 text-foreground">{selectedStop.addedChemical}</p>
                      <p className="mt-0.5 text-muted-foreground">{selectedStop.poolNote}</p>
                    </div>

                    {/* Toggle complete */}
                    <button
                      type="button"
                      onClick={() => toggleStopDone(selectedStop.id)}
                      className={`mt-2.5 flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl py-2 text-[12px] font-medium transition-colors ${
                        isDone
                          ? "bg-background text-deep ring-1 ring-accent/35"
                          : "bg-primary text-primary-foreground hover:opacity-92"
                      }`}
                    >
                      <CheckCircle2 className="size-3.5" strokeWidth={2} aria-hidden="true" />
                      {isDone ? "Completed — tap to reopen" : "Mark stop done & queue report"}
                    </button>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
