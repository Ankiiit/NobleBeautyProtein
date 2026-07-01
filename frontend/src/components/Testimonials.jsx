import { Star } from "lucide-react";
import { TESTIMONIALS, IMAGES } from "@/data/content";
import useReveal from "@/hooks/useReveal";

export default function Testimonials() {
  const ref = useReveal();
  return (
    <section
      id="reviews"
      data-testid="testimonials-section"
      ref={ref}
      className="relative py-24 md:py-32 bg-[#F6F1EA]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-20">
          <div>
            <div className="reveal flex items-center gap-3">
              <span className="eyebrow">Loved by thousands</span>
              <span className="h-px w-10 bg-[#C8A876]/60" />
            </div>
            <h2
              className="reveal font-display text-[40px] md:text-[54px] leading-[1.05] mt-5 text-[#1B1B1B] max-w-2xl"
              style={{ transitionDelay: "80ms" }}
            >
              A ritual, in her own words.
            </h2>
          </div>
          <div className="reveal flex items-center gap-3" style={{ transitionDelay: "160ms" }}>
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className="fill-[#C8A876] text-[#C8A876]"
                  strokeWidth={0}
                />
              ))}
            </div>
            <span className="text-[13px] tracking-[0.06em] text-[#1B1B1B]/70">
              4.9 · 2,140+ verified reviews
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {TESTIMONIALS.map((t, i) => (
            <article
              key={t.name}
              data-testid={`testimonial-${i}`}
              className="reveal relative bg-white/70 backdrop-blur-sm rounded-[22px] p-8 md:p-9 border border-[#C8A876]/25 hover:border-[#8F72C0]/50 transition-colors"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="flex mb-5">
                {[...Array(5)].map((_, s) => (
                  <Star
                    key={s}
                    size={13}
                    className="fill-[#C8A876] text-[#C8A876]"
                    strokeWidth={0}
                  />
                ))}
              </div>
              <p className="font-display text-[22px] md:text-[24px] leading-[1.35] text-[#1B1B1B]">
                “{t.quote}”
              </p>
              <div className="mt-8 flex items-center gap-4 pt-6 border-t border-[#C8A876]/25">
                <img
                  src={IMAGES[t.img]}
                  alt={t.name}
                  className="w-11 h-11 rounded-full object-cover"
                />
                <div>
                  <div className="text-[13px] text-[#1B1B1B]">{t.name}</div>
                  <div className="text-[11px] tracking-[0.2em] uppercase text-[#1B1B1B]/50 mt-0.5">
                    {t.role}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
