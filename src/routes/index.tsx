import { createFileRoute } from "@tanstack/react-router";
import {
  Check,
  Landmark,
  MapPinned,
  PieChart,
  Printer,
  Search,
  Share,
  Users,
  WifiOff,
  X,
  type LucideIcon,
} from "lucide-react";

import appIcon from "@/assets/app-icon.png.asset.json";
import portrait from "@/assets/developer-portrait.webp.asset.json";
import signature from "@/assets/signature.webp.asset.json";
import { OpenAppButton } from "@/components/site/OpenAppButton";
import { PhoneDemo } from "@/components/site/PhoneDemo";
import {
  APP_NAME,
  APP_NAME_LATIN,
  APP_TAGLINE,
  DEVELOPER_LINE,
  DEVELOPER_NAME,
  toBn,
} from "@/lib/site";
import { cn } from "@/lib/utils";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${APP_NAME} — ভোটার টোকেন অ্যাপ` },
      { name: "description", content: APP_TAGLINE },
      { property: "og:title", content: `${APP_NAME} — ভোটার টোকেন অ্যাপ` },
      { property: "og:description", content: APP_TAGLINE },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

interface Feature {
  icon: LucideIcon;
  title: string;
  text: string;
  span: string;
}

const FEATURES: Feature[] = [
  {
    icon: WifiOff,
    title: "নেট ছাড়াও চলে",
    text: "নির্বাচনের দিন নেট ভালো থাকে না। একবার নেট দিয়া খুলে রাখলে, পরে নেট ছাড়াই পুরা অ্যাপ চলবো।",
    span: "md:col-span-3",
  },
  {
    icon: Search,
    title: "১ সেকেন্ডে ভোটার পাওয়া যায়",
    text: "নাম, বাবার নাম, মায়ের নাম, ভোটার নং — যেকোনো একটা লিখলেই ভোটার চইলা আসে। লিস্টে খুঁজতে হয় না।",
    span: "md:col-span-3",
  },
  {
    icon: PieChart,
    title: "টোকেনের হিসাব অটো থাকে",
    text: "কয়জনরে দিছেন, কয়জন বাকি, কত % শেষ — উপরে সবসময় দেখা যায়। ডাবল টোকেন দেওয়ার ভয় নাই।",
    span: "md:col-span-2",
  },
  {
    icon: Printer,
    title: "স্লিপ প্রিন্ট + WhatsApp",
    text: "টোকেন স্লিপ প্রিন্ট করা যায়, চাইলে WhatsApp এও পাঠায়া দেওয়া যায়।",
    span: "md:col-span-2",
  },
  {
    icon: MapPinned,
    title: "ওয়ার্ড / গ্রাম দিয়া ফিল্টার",
    text: "আপনার ওয়ার্ড, আপনার গ্রাম — শুধু ওইটুকু দেখতে পারবেন। পুরা ইউনিয়ন ঘাঁটতে হইবো না।",
    span: "md:col-span-2",
  },
  {
    icon: Landmark,
    title: "ভোট কেন্দ্র দেখায়",
    text: "কোন ওয়ার্ডের ভোট কেন্দ্র কই, কোন রুম — ভোটাররে কইয়া দিতে পারবেন।",
    span: "md:col-span-3",
  },
  {
    icon: Users,
    title: "পরিবার একসাথে দেখা যায়",
    text: "এক পরিবারের সবাইরে একসাথে দেখা যায়। একজনের টোকেন দিলে বাকিদেরও খুঁজতে সুবিধা হয়।",
    span: "md:col-span-3",
  },
];

const INSTALL_STEPS = [
  "ইন্সটল করুন বাটনে চাপ দিন",
  "Chrome এর উপরে ৩ ডটে চাপ দিন",
  "Install app এ চাপ দিন",
  `ব্যাস, হোম স্ক্রিনে ${APP_NAME_LATIN} বইসা গেছে`,
];

const USE_STEPS = [
  "উপরে সার্চে ভোটারের নাম লিখুন",
  "ভোটাররে পাইলে “টোকেন দিন” চাপ দিন",
  "চাইলে স্লিপ প্রিন্ট করুন / WhatsApp এ পাঠান",
];

const NOTEBOOK_PROBLEMS = ["ভুল হয়", "সময় যায়", "ডাবল টোকেন হইয়া যায়"];
const APP_WINS = ["ভুলের সুযোগ নাই", "একজনরে একবারই টোকেন দেওয়া যায়", "হিসাব নিজে নিজে হইয়া যায়"];

function Index() {
  return (
    <div className="min-h-screen overflow-x-clip">
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Features />
        <Why />
        <Install />
        <HowToUse />
        <ClosingCall />
      </main>
      <DeveloperFooter />
    </div>
  );
}

function Eyebrow({ children, onInk }: { children: string; onInk?: boolean }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 font-display text-sm font-semibold tracking-wide",
        onInk ? "text-gold" : "text-brand",
      )}
    >
      <span aria-hidden className="h-px w-8 bg-current" />
      {children}
    </p>
  );
}

function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink-border bg-ink/85 text-ink-foreground backdrop-blur-md">
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 sm:px-6">
        <a href="#top" className="flex min-w-0 items-center gap-2.5">
          <img
            src={appIcon.url}
            alt=""
            width={40}
            height={40}
            className="size-10 shrink-0 rounded-xl shadow-soft"
          />
          <span className="truncate font-display text-lg font-bold">{APP_NAME}</span>
        </a>
        <div className="flex items-center gap-6">
          <nav className="hidden items-center gap-6 text-sm text-ink-muted md:flex">
            <a className="transition-colors hover:text-ink-foreground" href="#features">
              সুবিধা
            </a>
            <a className="transition-colors hover:text-ink-foreground" href="#install">
              ইনস্টল
            </a>
            <a className="transition-colors hover:text-ink-foreground" href="#use">
              ব্যবহার
            </a>
          </nav>
          <OpenAppButton size="sm" />
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="ink-backdrop text-ink-foreground">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-10 lg:pb-28 lg:pt-24">
        <div className="rise-in">
          <p className="inline-flex items-center gap-2 rounded-full border border-ink-border bg-ink-foreground/5 px-4 py-1.5 text-sm text-ink-muted">
            <span className="size-2 rounded-full bg-gold" aria-hidden />
            ভোটার টোকেন অ্যাপ
          </p>
          <h1 className="mt-6 text-[2.5rem] font-extrabold leading-[1.25] sm:text-6xl sm:leading-[1.2] lg:text-[4.25rem]">
            ভোটার খোঁজা, টোকেন দেওয়া, হিসাব রাখা —{" "}
            <span className="text-gold-gradient">এখন এক অ্যাপেই।</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink-muted sm:text-xl">
            ভোটের দিন কারে টোকেন দিছেন, কারে দেন নাই — এই হিসাব খাতায় লিখতে হয় না। অ্যাপেই সব
            থাকে।
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <OpenAppButton />
            <a
              href="#install"
              className="inline-flex h-14 items-center rounded-full border border-ink-border px-7 font-display text-lg font-semibold transition-colors hover:bg-ink-foreground/10 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-gold/70"
            >
              কেমনে ইনস্টল করবেন?
            </a>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-ink-muted">
            {["নেট ছাড়াও চলে", "১ সেকেন্ডে ভোটার", "ডাবল টোকেনের ভয় নাই"].map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <Check aria-hidden className="size-4 text-gold" strokeWidth={3} />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="rise-in [animation-delay:150ms]">
          <PhoneDemo />
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          <Eyebrow>এই অ্যাপটা কী করে?</Eyebrow>
          <h2 className="mt-4 text-4xl font-bold leading-[1.3] sm:text-5xl sm:leading-[1.25]">
            এইটা একটা ভোটার টোকেন অ্যাপ।
          </h2>
        </div>
        <div className="space-y-6 text-lg text-muted-foreground sm:text-xl">
          <p>
            ভোটের দিন কারে টোকেন দিছেন, কারে দেন নাই — এই হিসাব খাতায় লিখতে হয় না। অ্যাপেই সব
            থাকে।
          </p>
          <p className="rounded-3xl border border-border bg-card p-6 text-foreground shadow-soft sm:p-8">
            নাম লিখলেই ভোটার চইলা আসে। টোকেন দিলেই{" "}
            <span className="inline-grid size-7 translate-y-1 place-items-center rounded-full bg-success text-primary-foreground">
              <Check aria-label="টিক" className="size-4" strokeWidth={3} />
            </span>{" "}
            হইয়া যায়। প্রিন্ট কইরা স্লিপও দিয়া দেওয়া যায়।
          </p>
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features" className="border-y border-border bg-muted/60">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <Eyebrow>সুবিধা</Eyebrow>
        <h2 className="mt-4 text-4xl font-bold leading-[1.3] sm:text-5xl">সুবিধা কী কী?</h2>
        <ul className="mt-12 grid gap-4 md:grid-cols-6 md:gap-5">
          {FEATURES.map((feature, index) => (
            <li
              key={feature.title}
              className={cn(
                "group relative overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-8",
                feature.span,
              )}
            >
              <span
                aria-hidden
                className="absolute -right-2 -top-6 font-display text-[7rem] font-extrabold leading-none text-primary/8 transition-colors group-hover:text-brand/12"
              >
                {toBn(index + 1)}
              </span>
              <span className="grid size-12 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-soft">
                <feature.icon aria-hidden className="size-6" />
              </span>
              <h3 className="mt-5 text-xl font-bold leading-snug sm:text-2xl">{feature.title}</h3>
              <p className="mt-2 text-muted-foreground">{feature.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Why() {
  return (
    <section className="ink-backdrop text-ink-foreground">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <Eyebrow onInk>কেন এই অ্যাপটা ব্যবহার করবেন?</Eyebrow>
        <h2 className="mt-4 max-w-3xl text-4xl font-bold leading-[1.3] sm:text-5xl sm:leading-[1.25]">
          কারণ ভোটের দিন সময় কম, ভিড় বেশি।
        </h2>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-ink-border bg-ink-foreground/5 p-6 sm:p-8">
            <p className="font-display text-lg font-semibold text-ink-muted">খাতায় লিখতে গেলে</p>
            <ul className="mt-5 space-y-4 text-xl">
              {NOTEBOOK_PROBLEMS.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand/20 text-brand">
                    <X aria-hidden className="size-4" strokeWidth={3} />
                  </span>
                  <span className="text-ink-muted">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-gold/40 bg-ink-foreground/10 p-6 shadow-lift sm:p-8">
            <p className="font-display text-lg font-semibold text-gold">এই অ্যাপে</p>
            <ul className="mt-5 space-y-4 text-xl">
              {APP_WINS.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-gold text-ink">
                    <Check aria-hidden className="size-4" strokeWidth={3} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-14 max-w-4xl font-display text-3xl font-bold leading-[1.4] sm:text-4xl sm:leading-[1.35]">
          আর সবচেয়ে বড় কথা —{" "}
          <span className="text-gold-gradient">নেট না থাকলেও চলে।</span> গ্রামে, কেন্দ্রে, যেকোনো
          জায়গায়।
        </p>
      </div>
    </section>
  );
}

function StepList({ steps }: { steps: string[] }) {
  return (
    <ol className="space-y-3">
      {steps.map((step, index) => (
        <li
          key={step}
          className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-soft sm:p-5"
        >
          <span className="grid size-11 place-items-center rounded-full bg-primary font-display text-xl font-bold text-primary-foreground">
            {toBn(index + 1)}
          </span>
          <span className="text-lg font-medium sm:text-xl">{step}</span>
        </li>
      ))}
    </ol>
  );
}

function Install() {
  return (
    <section id="install" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div>
          <Eyebrow>ইনস্টল</Eyebrow>
          <h2 className="mt-4 text-4xl font-bold leading-[1.3] sm:text-5xl sm:leading-[1.25]">
            কেমনে ইনস্টল করবেন?
          </h2>
          <p className="mt-5 inline-flex items-center rounded-full bg-brand px-5 py-2 font-display text-lg font-semibold text-brand-foreground shadow-glow">
            ৩০ সেকেন্ডে
          </p>
          <div className="mt-8 hidden lg:block">
            <OpenAppButton />
          </div>
        </div>
        <div>
          <StepList steps={INSTALL_STEPS} />
          <div className="mt-5 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-dashed border-primary/40 bg-accent/60 p-4 sm:p-5">
            <span className="grid size-11 place-items-center rounded-full bg-card text-primary shadow-soft">
              <Share aria-hidden className="size-5" />
            </span>
            <p className="text-lg">
              iPhone হইলে Safari দিয়া খুলে{" "}
              <strong className="font-semibold">Share → Add to Home Screen</strong> দিন।
            </p>
          </div>
          <div className="mt-8 lg:hidden">
            <OpenAppButton className="w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}

function HowToUse() {
  return (
    <section id="use" className="border-t border-border bg-muted/60">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div>
            <Eyebrow>ব্যবহার</Eyebrow>
            <h2 className="mt-4 text-4xl font-bold leading-[1.3] sm:text-5xl sm:leading-[1.25]">
              কেমনে ব্যবহার করবেন?
            </h2>
          </div>
          <div>
            <StepList steps={USE_STEPS} />
            <p className="mt-8 font-display text-5xl font-extrabold text-primary">ব্যাস।</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ClosingCall() {
  return (
    <section className="ink-backdrop text-ink-foreground">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center sm:px-6 lg:py-24">
        <img
          src={appIcon.url}
          alt={`${APP_NAME} অ্যাপের আইকন`}
          width={112}
          height={112}
          loading="lazy"
          className="size-28 rounded-[1.75rem] shadow-lift ring-1 ring-ink-border"
        />
        <h2 className="mt-8 text-3xl font-bold leading-[1.35] sm:text-5xl sm:leading-[1.3]">
          ভোটার খোঁজা, টোকেন দেওয়া, হিসাব রাখা —{" "}
          <span className="text-gold-gradient">এখন এক অ্যাপেই।</span>
        </h2>
        <OpenAppButton className="mt-10" />
      </div>
    </section>
  );
}

function DeveloperFooter() {
  return (
    <footer className="bg-paper">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid items-center gap-10 md:grid-cols-[auto_minmax(0,1fr)] md:gap-16">
          <div className="mx-auto w-56 -rotate-2 rounded-2xl border border-border bg-paper p-3 shadow-lift sm:w-64">
            <img
              src={portrait.url}
              alt={`${DEVELOPER_NAME} — পেন্সিলে আঁকা ছবি`}
              width={896}
              height={1152}
              loading="lazy"
              className="aspect-[7/9] w-full rounded-lg object-cover mix-blend-multiply"
            />
          </div>
          <div className="text-center md:text-left">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-brand">
              Developer
            </p>
            <img
              src={signature.url}
              alt={`${DEVELOPER_NAME} এর সই`}
              width={1325}
              height={396}
              loading="lazy"
              className="mx-auto mt-4 w-72 mix-blend-multiply sm:w-96 md:mx-0 md:-ml-4"
            />
            <p className="mt-4 font-serif text-2xl italic text-muted-foreground sm:text-3xl">
              “{DEVELOPER_LINE}”
            </p>
          </div>
        </div>
        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p className="flex items-center gap-2">
            <img
              src={appIcon.url}
              alt=""
              width={24}
              height={24}
              loading="lazy"
              className="size-6 rounded-md"
            />
            {APP_NAME} · {APP_NAME_LATIN}
          </p>
          <p>{DEVELOPER_LINE}</p>
        </div>
      </div>
    </footer>
  );
}
