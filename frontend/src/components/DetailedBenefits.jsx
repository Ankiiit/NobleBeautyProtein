import { Sparkles, HeartPulse, Scissors, Leaf } from "lucide-react";
import { DETAILED_BENEFITS, IMAGES } from "@/data/content";
import useReveal from "@/hooks/useReveal";

const ICONS = [Sparkles, HeartPulse, Scissors, Leaf];

export default function DetailedBenefits() {
  const ref = useReveal();
  return (
    <section
      id="shop"
      data-testid="detailed-benefits"
      ref={ref}
      className="relative py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
        <div className="lg:col-span-6 order-2 lg:order-1">
          <div className="reveal flex items-center gap-3">
            <span className="eyebrow">Beauty from within</span>
            <span className="h-px w-10 bg-[#C8A876]/60" />
          </div>

          <h2
            data-testid="detailed-benefits-title"
            className="reveal font-display text-[42px] md:text-[56px] leading-[1.05] mt-5 text-[#1B1B1B]"
            style={{ transitionDelay: "80ms" }}
          >
            Nourish. Strengthen.
            <br />
            <span className="italic text-[#8F72C0]">Glow.</span>
          </h2>

          <p
            className="reveal mt-6 max-w-md text-[15px] leading-[1.75] text-[#1B1B1B]/70"
            style={{ transitionDelay: "140ms" }}
          >
            Our unique blend combines the power of hydrolysed collagen and grass-fed
            whey to help you look and feel your best — every day.
          </p>

          <ul className="mt-10 space-y-6">
            {DETAILED_BENEFITS.map((b, i) => {
              const Icon = ICONS[i];
              return (
                <li
                  key={b.title}
                  data-testid={`detailed-benefit-${i}`}
                  className="reveal flex items-start gap-5"
                  style={{ transitionDelay: `${180 + i * 80}ms` }}
                >
                  <div className="mt-0.5 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#E7DDF3] text-[#8F72C0] shrink-0">
                    <Icon size={18} strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="text-[11px] tracking-[0.28em] uppercase text-[#1B1B1B]">
                      {b.title}
                    </div>
                    <p className="mt-1.5 text-[14px] leading-[1.65] text-[#1B1B1B]/65 max-w-[430px]">
                      {b.copy}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Product visual */}
        <div className="lg:col-span-6 order-1 lg:order-2 relative">
          <div className="reveal relative aspect-[4/5] md:aspect-[5/6] rounded-[28px] overflow-hidden bg-[#EDE6DB]">
            <img
              src={IMAGES.productPouch}
              alt="Noble Beauty Protein pouch"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/15 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-[#F6F1EA]">
              <div>
                <div className="text-[10px] tracking-[0.32em] uppercase opacity-90">
                  Chocolate · 400g
                </div>
                <div className="font-display text-[28px] md:text-[34px] leading-none mt-1">
                  Noble
                </div>
              </div>
              <div className="text-[11px] tracking-[0.28em] uppercase opacity-90">
                30 servings
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
