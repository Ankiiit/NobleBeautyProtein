import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { ArrowRight, Check } from "lucide-react";
import useReveal from "@/hooks/useReveal";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EmailSignup() {
  const ref = useReveal();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/subscribe`, { email, source: "landing_page" });
      setSuccess(true);
      toast.success("You're on the list — 15% off is on its way.", {
        description: "Check your inbox for your welcome code and free Glow Guide.",
      });
    } catch (err) {
      const detail = err?.response?.data?.detail;
      toast.error("Something went wrong.", {
        description: typeof detail === "string" ? detail : "Please try again in a moment.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="signup"
      data-testid="signup-section"
      ref={ref}
      className="relative py-24 md:py-32 bg-[#F6F1EA] overflow-hidden"
    >
      {/* Decorative lavender arc */}
      <div className="pointer-events-none absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-[#E7DDF3] blur-3xl opacity-70" />

      <div className="relative max-w-4xl mx-auto px-6 md:px-10 text-center">
        <div className="reveal flex items-center justify-center gap-3">
          <span className="h-px w-10 bg-[#C8A876]/60" />
          <span className="eyebrow">Join the ritual</span>
          <span className="h-px w-10 bg-[#C8A876]/60" />
        </div>

        <h2
          data-testid="signup-title"
          className="reveal font-display text-[44px] md:text-[62px] leading-[1.05] mt-6 text-[#1B1B1B]"
          style={{ transitionDelay: "80ms" }}
        >
          Get <span className="italic text-[#8F72C0]">15% off</span> + our free Glow Guide.
        </h2>

        <p
          className="reveal mt-6 max-w-xl mx-auto text-[15px] leading-[1.75] text-[#1B1B1B]/70"
          style={{ transitionDelay: "140ms" }}
        >
          Reserve your first bottle at launch and we'll email you an exclusive
          15% welcome code + our 12-page Glow Guide — rituals, recipes and
          science, curated by our nutritionists.
        </p>

        {/* Incentive chips */}
        <div
          data-testid="signup-perks"
          className="reveal mt-8 flex flex-wrap items-center justify-center gap-2.5"
          style={{ transitionDelay: "180ms" }}
        >
          {[
            "15% welcome code",
            "Free Glow Guide (PDF)",
            "Early launch access",
            "No spam",
          ].map((p) => (
            <span
              key={p}
              className="px-3.5 py-1.5 rounded-full bg-white/80 border border-[#C8A876]/40 text-[11px] tracking-[0.16em] uppercase text-[#1B1B1B]/75"
            >
              {p}
            </span>
          ))}
        </div>

        <form
          data-testid="signup-form"
          onSubmit={submit}
          className="reveal mt-10 max-w-xl mx-auto"
          style={{ transitionDelay: "220ms" }}
        >
          <div className="flex flex-col sm:flex-row items-stretch gap-3 sm:gap-2 bg-white/80 backdrop-blur-sm border border-[#C8A876]/40 rounded-full p-2 sm:pl-6">
            <input
              data-testid="signup-email-input"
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
              data-testid="signup-submit-button"
              type="submit"
              disabled={loading || success}
              className="btn-pill lavender disabled:opacity-70"
            >
              {success ? (
                <>
                  <Check size={14} strokeWidth={2} />
                  Code sent
                </>
              ) : loading ? (
                "Sending…"
              ) : (
                <>
                  Claim 15% Off <ArrowRight size={14} strokeWidth={1.6} />
                </>
              )}
            </button>
          </div>
          <p className="mt-5 text-[11px] tracking-[0.2em] uppercase text-[#1B1B1B]/40">
            No spam. Unsubscribe anytime.
          </p>
        </form>
      </div>
    </section>
  );
}
