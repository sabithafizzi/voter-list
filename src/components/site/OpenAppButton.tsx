import { useEffect, useState } from "react";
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

export function OpenAppButton({ size = "lg", tone = "brand", className }: OpenAppButtonProps) {
  const classes = cn(base, sizes[size], tones[tone], className);
  const [deferred, setDeferred] = useState<any>(null);

  useEffect(() => {
    const handler = (e: any) => {
      e.preventDefault();
      setDeferred(e);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const content = (
    <>
      ইনস্টল করুন
      <Download aria-hidden className="size-[1.1em] transition-transform duration-200 group-hover:translate-y-0.5" />
    </>
  );

  const handleClick = async () => {
    if (deferred) {
      deferred.prompt();
      const choice = await deferred.userChoice;
      setDeferred(null);
      if (choice?.outcome === "accepted") return;
    }
    if (APP_URL) {
      window.location.href = APP_URL;
      return;
    }
    toast("অ্যাপের লিংক শিগগিরই দেওয়া হইবো", {
      description: "একটু পরে আবার চাপ দীন।",
    });
  };

  return (
    <button type="button" className={classes} onClick={handleClick}>
      {content}
    </button>
  );
}
