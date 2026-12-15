import { Download } from "lucide-react";
import { toast } from "sonner";

import { APP_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-display font-semibold transition-all duration-200 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-gold/70 active:scale-[0.98] cursor-pointer";

const sizes = {
  sm: "h-10 px-5 text-sm",
  lg: "h-14 px-8 text-lg",
} as const;

const tones = {
  brand: "bg-brand text-brand-foreground shadow-glow hover:brightness-110",
  light: "bg-ink-foreground text-ink shadow-soft hover:bg-gold",
} as const;

interface OpenAppButtonProps {
  size?: keyof typeof sizes;
  tone?: keyof typeof tones;
  className?: string;
}

/** The main call to action. Opens the app once its link is set in src/lib/site.ts. */
export function OpenAppButton({ size = "lg", tone = "brand", className }: OpenAppButtonProps) {
  const classes = cn(base, sizes[size], tones[tone], className);
  const content = (
    <>
      ইন্সটল করুন
      <Download
        aria-hidden
        className="size-[1.1em] transition-transform duration-200 group-hover:translate-y-0.5"
      />
    </>
  );

  if (APP_URL) {
    return (
      <a href={APP_URL} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      onClick={() =>
        toast("অ্যাপের লিংক শিগগিরই দেওয়া হইবো", {
          description: "একটু পরে আবার চাপ দিন।",
        })
      }
    >
      {content}
    </button>
  );
}
