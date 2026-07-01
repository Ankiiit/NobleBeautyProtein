import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { X, ArrowRight, Check, Sparkles } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STORAGE_KEY = "noble_exit_intent_seen_v1";

/**
 * Exit-intent modal.
 * - Desktop: fires when the mouse leaves the top of the viewport (classic exit intent).
 * - Mobile: fires after 20s of dwell time on the page.
 * - Suppressed for 7 days after dismiss/submit (localStorage).
 */
export default function ExitIntentModal() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const firedRef = useRef(false);

  useEffect(() => {
    // Skip if seen recently
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const seenAt = parseInt(raw, 10);
        if (!Number.isNaN(seenAt) && Date.now() - seenAt < 7 * 24 * 60 * 60 * 1000) {
          return;
        }
      }
    } catch {
      /* ignore */
    }

    const fire = () => {
      if (firedRef.current) return;
      firedRef.current = true;
      setOpen(true);
    };

    const onMouseOut = (e) => {
      // fired only when mouse leaves through the top of the window
      if (e.relatedTarget || e.toElement) return;
      if (e.clientY <= 4) fire();
    };

    const isTouch = matchMedia("(hover: none)").matches;
    let timer;
    if (isTouch) {
      timer = setTimeout(fire, 20000);
    } else {
      document.addEventListener("mouseout", onMouseOut);
    }

    return () => {
      document.removeEventListener("mouseout", onMouseOut);
      if (timer) clearTimeout(timer);
    };
  }, []);

  const persistSeen = () => {
    try {
      localStorage.setItem(STORAGE_KEY, String(Date.now()));
    } catch {
      /* ignore */
    }
  };

  const close = () => {
    setOpen(false);
    persistSeen();
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/subscribe`, { email, source: "exit_intent" });
      setSuccess(true);
      persistSeen();
      toast.success("Your 15% off is on its way.", {
        description: "Check your inbox — the Glow Guide is included.",
      });
      setTimeout(() => setOpen(false), 1400);
    } catch {
      toast.error("Something went wrong. Please try again in a moment.");
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div
      data-testid="exit-intent-modal"
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 md:p-6"
    >
      {/* Backdrop */}
      <button
        data-testid="exit-intent-backdrop"
        aria-label="Close"
        onClick={close}
        className="absolute inset-0 bg-[#1B1B1B]/55 backdrop-blur-sm animate-[fadeIn_240ms_ease-out]"
      />

      {/* Card */}
      <div
        className="relative w-full max-w-lg bg-[#F6F1EA] border border-[#C8A876]/40 rounded-[24px] p-8 md:p-10 shadow-[0_30px_80px_-20px_rgba(27,27,27,0.4)] animate-[popIn_360ms_cubic-bezier(0.2,0.7,0.2,1)]"
      >
        <button
          data-testid="exit-intent-close"
          onClick={close}
          aria-label="Close"
          className="absolute top-4 right-4 w-9 h-9 rounded-full border border-[#C8A876]/40 flex items-center justify-center text-[#1B1B1B]/60 hover:text-[#8F72C0] hover:border-[#8F72C0] transition-colors"
        >
          <X size={15} />
        </button>

        <div className="flex items-center gap-2 text-[#8F72C0]">
          <Sparkles size={16} strokeWidth={1.6} />
          <span className="eyebrow" style={{ color: "#8F72C0" }}>
            Wait — before you go
          </span>
        </div>

        <h3 className="font-display text-[34px] md:text-[42px] leading-[1.05] mt-4 text-[#1B1B1B]">
          Here&apos;s <span className="italic text-[#8F72C0]">15% off</span>
          <br />on us.
        </h3>

        <p className="mt-4 text-[14px] leading-[1.7] text-[#1B1B1B]/70">
          Reserve your first Noble bottle and we&apos;ll send you an exclusive
          welcome code plus our free 12-page Glow Guide.
        </p>

        <form onSubmit={submit} className="mt-7">
          <div className="flex flex-col sm:flex-row items-stretch gap-2 bg-white border border-[#C8A876]/40 rounded-full p-1.5 sm:pl-6">
            <input
              data-testid="exit-intent-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              disabled={loading || success}
              className="flex-1 bg-transparent px-4 sm:px-0 py-3 text-[15px] text-[#1B1B1B] placeholder:text-[#1B1B1B]/40 outline-none disabled:opacity-70"
              aria-label="Email address"
              required
            />
            <button
              data-testid="exit-intent-submit"
              type="submit"
              disabled={loading || success}
              className="btn-pill lavender disabled:opacity-70"
            >
              {success ? (
                <>
                  <Check size={14} strokeWidth={2} />
                  Sent
                </>
              ) : loading ? (
                "Sending…"
              ) : (
                <>
                  Claim 15% Off
                  <ArrowRight size={13} strokeWidth={1.6} />
                </>
              )}
            </button>
          </div>
          <button
            type="button"
            onClick={close}
            data-testid="exit-intent-dismiss"
            className="mt-5 text-[11px] tracking-[0.22em] uppercase text-[#1B1B1B]/45 hover:text-[#1B1B1B]/75 transition-colors"
          >
            No thanks, I&apos;ll pay full price
          </button>
        </form>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0 }
          to { opacity: 1 }
        }
        @keyframes popIn {
          from { opacity: 0; transform: translateY(14px) scale(0.97) }
          to { opacity: 1; transform: none }
        }
      `}</style>
    </div>
  );
}
