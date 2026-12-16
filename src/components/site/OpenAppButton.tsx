import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { APP_URL } from "@/lib/site";

export function OpenAppButton({ className = "" }: { className?: string }) {
  const [deferred, setDeferred] = useState<any>(null);
  useEffect(() => {
    const h = (e: any) => { e.preventDefault(); setDeferred(e); };
    window.addEventListener("beforeinstallprompt", h);
    return () => window.removeEventListener("beforeinstallprompt", h);
  }, []);
  const handleInstall = async () => {
    try { fetch("/api/download", { method: "POST" }).catch(() => {}); } catch {}
    if (deferred) {
      deferred.prompt();
      const choice = await deferred.userChoice;
      if (choice.outcome === "accepted") return;
      setDeferred(null);
    }
    window.location.href = APP_URL;
  };
  return (
    <button onClick={handleInstall} className={`inline-flex items-center gap-2 bg-[#0d7a3f] hover:bg-[#0a6132] text-white font-bold px-6 py-3 rounded-xl shadow ${className}`}>
      <Download size={20} /> ডাউনলোড / ইনস্টল করো
    </button>
  );
}
