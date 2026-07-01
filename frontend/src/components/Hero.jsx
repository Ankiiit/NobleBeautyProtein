import { ArrowRight } from "lucide-react";
import useReveal from "@/hooks/useReveal";
import { IMAGES } from "@/data/content";

export default function Hero() {
  const ref = useReveal();
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="top"
      data-testid="hero-section"
      ref={ref}
      className="relative pt-32 md:pt-36 pb-16 md:pb-24 overflow-hidden grain"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* LEFT */}
        <div className="lg:col-span-6 relative">
          <span
            data-testid="hero-eyebrow"
            className="reveal inline-block px-4 py-1.5 rounded-full bg-[#E7DDF3] text-[10px] tracking-[0.32em] uppercase text-[#8F72C0] font-semibold"
          >
            Beauty · Strength · Confidence
          </span>

          <h1
            data-testid="hero-headline"
            className="reveal font-display text-[54px] leading-[1.02] md:text-[76px] md:leading-[1.02] lg:text-[92px] mt-8 tracking-[-0.01em]"
            style={{ transitionDelay: "80ms" }}
          >
            <span className="text-[#1B1B1B] italic-serif">Elevate Your</span>
            <br />
            <span className="text-[#8F72C0] italic">Beauty Ritual</span>
          </h1>

          <span className="gold-underline reveal" style={{ transitionDelay: "160ms" }} />

          <p
            data-testid="hero-sub"
            className="reveal mt-8 max-w-md text-[15px] md:text-[16px] leading-[1.7] text-[#1B1B1B]/70"
            style={{ transitionDelay: "220ms" }}
          >
            A premium collagen + whey protein blend designed to support glowing skin,
            lean muscle and overall wellbeing — crafted for the woman who wants both
            beauty and strength.
          </p>

          {/* Stats */}
          <div
            data-testid="hero-stats"
            className="reveal mt-10 flex items-center gap-6 md:gap-9"
            style={{ transitionDelay: "300ms" }}
          >
            <Stat value="24g" label="Protein" />
            <div className="stat-divider" />
            <Stat value="10g" label="Collagen" />
            <div className="stat-divider" />
            <Stat value="Low" label="Sugar" />
          </div>

          {/* CTAs */}
          <div
            className="reveal mt-10 flex items-center gap-8"
            style={{ transitionDelay: "380ms" }}
          >
            <button
              data-testid="hero-shop-now-button"
              onClick={() => scrollTo("signup")}
              className="btn-pill lavender"
            >
              Shop Now
            </button>
            <button
              data-testid="hero-learn-more-button"
              onClick={() => scrollTo("benefits")}
              className="btn-ghost"
            >
              Learn More <ArrowRight size={14} strokeWidth={1.6} />
            </button>
          </div>

          {/* Trust row */}
          <div
            className="reveal mt-14 flex items-center gap-6 text-[11px] uppercase tracking-[0.28em] text-[#1B1B1B]/50"
            style={{ transitionDelay: "440ms" }}
          >
            <span>Gluten-free</span>
            <span className="w-1 h-1 rounded-full bg-[#C8A876]" />
            <span>Grass-fed whey</span>
            <span className="w-1 h-1 rounded-full bg-[#C8A876]" />
            <span>Third-party tested</span>
          </div>
        </div>

        {/* RIGHT — imagery collage */}
        <div className="lg:col-span-6 relative">
          <div className="relative aspect-[4/5] md:aspect-[5/6] rounded-[28px] overflow-hidden bg-[#EDE6DB] reveal">
            <img
              src={IMAGES.heroPortrait}
              alt="Woman enjoying Noble protein"
              className="w-full h-full object-cover"
              loading="eager"
            />
            {/* Product pouch overlay */}
            <div className="absolute -bottom-8 -left-8 md:-bottom-10 md:-left-10 w-40 md:w-56 aspect-[4/5] rounded-[20px] overflow-hidden shadow-[0_20px_60px_-20px_rgba(143,114,192,0.55)] rotate-[-4deg] bg-[#B79ED6]">
              <img
                src={IMAGES.productPouch}
                alt="Noble protein pouch"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Gold hairline decoration */}
            <div className="absolute top-6 right-6 w-16 h-[1px] bg-[#C8A876]/70" />
            <div className="absolute top-6 right-6 w-[1px] h-16 bg-[#C8A876]/70" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }) {
  return (
    <div>
      <div className="font-display text-[32px] md:text-[38px] leading-none text-[#8F72C0]">
        {value}
      </div>
      <div className="mt-1 text-[10px] tracking-[0.28em] uppercase text-[#1B1B1B]/60">
        {label}
      </div>
    </div>
  );
}
