import { useMemo, useState } from "react";
import { Check, MapPin, MessageCircle, Printer, Search, WifiOff } from "lucide-react";

import appIcon from "@/assets/app-icon.png.asset.json";
import { toBn } from "@/lib/site";
import { cn } from "@/lib/utils";

interface Voter {
  id: number;
  name: string;
  father: string;
  mother: string;
  voterNo: string;
  ward: string;
  village: string;
  room: string;
}

// Sample people for the demo only; none of them is a real voter.
const VOTERS: Voter[] = [
  {
    id: 1,
    name: "মোঃ আব্দুল করিম",
    father: "মোঃ আব্দুর রহিম",
    mother: "আমেনা খাতুন",
    voterNo: "০৪১২",
    ward: "৩",
    village: "পূর্বপাড়া",
    room: "২",
  },
  {
    id: 2,
    name: "রহিমা বেগম",
    father: "মোঃ সিরাজুল ইসলাম",
    mother: "জাহানারা বেগম",
    voterNo: "০৪১৩",
    ward: "৩",
    village: "পূর্বপাড়া",
    room: "৪",
  },
  {
    id: 3,
    name: "মোঃ জসিম উদ্দিন",
    father: "মোঃ নুরুল হক",
    mother: "সালেহা বেগম",
    voterNo: "০৫৩৮",
    ward: "৩",
    village: "মধ্যপাড়া",
    room: "১",
  },
];

const TOTAL = 1248;
const GIVEN_BEFORE = 785;

/** A small working copy of the app's main screen: search, give a token once, watch the count move. */
export function PhoneDemo() {
  const [query, setQuery] = useState("");
  const [given, setGiven] = useState<ReadonlySet<number>>(() => new Set([2]));

  const results = useMemo(() => {
    const q = query.trim();
    if (!q) return VOTERS;
    return VOTERS.filter((v) =>
      [v.name, v.father, v.mother, v.voterNo].some((field) => field.includes(q)),
    );
  }, [query]);

  const givenCount = GIVEN_BEFORE + given.size;
  const percent = Math.round((givenCount / TOTAL) * 100);

  return (
    <div className="relative mx-auto w-full max-w-[22rem]">
      <div
        aria-hidden
        className="absolute -inset-8 -z-10 rounded-full bg-primary/40 blur-3xl"
      />
      <div className="rounded-[2.6rem] border border-ink-border bg-ink-soft p-2.5 shadow-lift">
        <div className="overflow-hidden rounded-[2rem] bg-background text-foreground">
          {/* App bar */}
          <div className="bg-ink px-4 pb-4 pt-3 text-ink-foreground">
            <div className="flex items-center justify-between text-[0.7rem] text-ink-muted">
              <span>৯:৪১</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-ink-foreground/10 px-2 py-0.5">
                <WifiOff aria-hidden className="size-3" /> নেট নাই — তাও চলে
              </span>
            </div>
            <div className="mt-3 flex items-center gap-2.5">
              <img
                src={appIcon.url}
                alt=""
                width={36}
                height={36}
                className="size-9 rounded-xl"
              />
              <div className="min-w-0">
                <p className="font-display text-base font-semibold leading-tight">ভোটার লিস্ট</p>
                <p className="text-[0.7rem] leading-tight text-ink-muted">ওয়ার্ড ৩ · পূর্বপাড়া</p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <Stat label="দেওয়া হইছে" value={toBn(givenCount)} />
              <Stat label="বাকি" value={toBn(TOTAL - givenCount)} />
              <Stat label="শেষ" value={`${toBn(percent)}%`} highlight />
            </div>
            <div
              className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink-foreground/15"
              role="progressbar"
              aria-label="টোকেন দেওয়া শেষ"
              aria-valuenow={percent}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full rounded-full bg-gold transition-[width] duration-500"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>

          {/* Search */}
          <div className="px-3 pt-3">
            <label className="flex h-11 items-center gap-2 rounded-2xl border border-border bg-card px-3 shadow-soft focus-within:ring-3 focus-within:ring-ring/30">
              <Search aria-hidden className="size-4 shrink-0 text-muted-foreground" />
              <span className="sr-only">ভোটার খুঁজুন</span>
              <input
                type="text"
                inputMode="search"
                autoComplete="off"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                maxLength={40}
                placeholder="নাম / বাবার নাম / ভোটার নং"
                className="min-w-0 flex-1 bg-transparent text-sm outline-hidden placeholder:text-muted-foreground"
              />
            </label>
          </div>

          {/* Voters */}
          <ul className="h-[21.5rem] space-y-2 overflow-y-auto p-3">
            {results.length === 0 ? (
              <li className="rounded-2xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                এই নামে কাউরে পাওয়া যায় নাই
              </li>
            ) : (
              results.map((voter) => {
                const done = given.has(voter.id);
                return (
                  <li
                    key={voter.id}
                    className={cn(
                      "rounded-2xl border bg-card p-3 transition-colors",
                      done ? "border-success/40 bg-accent/60" : "border-border",
                    )}
                  >
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
                      <div className="min-w-0">
                        <p className="truncate font-display text-[0.95rem] font-semibold leading-snug">
                          {voter.name}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          পিতা: {voter.father}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[0.7rem] font-medium text-muted-foreground">
                        নং {voter.voterNo}
                      </span>
                    </div>
                    <p className="mt-1.5 flex items-center gap-1 text-[0.7rem] text-muted-foreground">
                      <MapPin aria-hidden className="size-3 shrink-0" />
                      <span className="truncate">
                        {voter.village} · কেন্দ্র: প্রাথমিক বিদ্যালয়, রুম {voter.room}
                      </span>
                    </p>
                    {done ? (
                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                          <span className="grid size-5 place-items-center rounded-full bg-success text-primary-foreground">
                            <Check aria-hidden className="size-3.5" strokeWidth={3} />
                          </span>
                          টোকেন দেওয়া হইছে
                        </span>
                        <span className="flex items-center gap-1.5 text-muted-foreground" aria-hidden>
                          <span className="grid size-7 place-items-center rounded-full bg-muted">
                            <Printer className="size-3.5" />
                          </span>
                          <span className="grid size-7 place-items-center rounded-full bg-muted">
                            <MessageCircle className="size-3.5" />
                          </span>
                        </span>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setGiven((prev) => new Set(prev).add(voter.id))}
                        aria-label={`${voter.name} — টোকেন দিন`}
                        className="mt-2.5 h-9 w-full cursor-pointer rounded-xl bg-brand font-display text-sm font-semibold text-brand-foreground transition hover:brightness-110 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98]"
                      >
                        টোকেন দিন
                      </button>
                    )}
                  </li>
                );
              })
            )}
          </ul>
        </div>
      </div>
      <p className="mt-4 text-center text-sm text-ink-muted">
        নমুনা — নিজে চাপ দিয়া দেখুন
      </p>
    </div>
  );
}

function Stat({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="rounded-xl bg-ink-foreground/8 px-1 py-2">
      <p
        className={cn(
          "font-display text-lg font-bold leading-tight tabular-nums",
          highlight && "text-gold",
        )}
      >
        {value}
      </p>
      <p className="text-[0.65rem] leading-tight text-ink-muted">{label}</p>
    </div>
  );
}
