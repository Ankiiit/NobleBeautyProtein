import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

/**
 * Mobile-only sticky CTA bar. Appears after the user scrolls past the hero.
 * Hidden on md+ breakpoints.
 */
export default function StickyCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSignup = () => {
    const el = document.getElementById("signup");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      data-testid="mobile-sticky-cta"
      aria-hidden={!visible}
      className={`md:hidden fixed inset-x-0 bottom-0 z-40 transition-transform duration-500 ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="mx-3 mb-3 rounded-full bg-[#F6F1EA]/95 backdrop-blur-xl border border-[#C8A876]/40 shadow-[0_20px_60px_-20px_rgba(27,27,27,0.25)] flex items-center gap-3 pl-5 pr-2 py-2">
        <div className="flex-1 min-w-0">
          <div className="text-[10px] tracking-[0.24em] uppercase text-[#C8A876] leading-none">
            Launching soon
          </div>
          <div className="mt-1 text-[13px] text-[#1B1B1B] leading-tight truncate">
            Get <span className="font-semibold">15% off</span> + free Glow Guide
          </div>
        </div>
        <button
          data-testid="mobile-sticky-cta-button"
          onClick={scrollToSignup}
          className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#8F72C0] text-white text-[11px] tracking-[0.16em] uppercase font-medium shrink-0"
        >
          Claim
          <ArrowRight size={13} strokeWidth={1.8} />
        </button>
      </div>
    </div>
  );
}
