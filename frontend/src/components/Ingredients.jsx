import { INGREDIENTS } from "@/data/content";
import useReveal from "@/hooks/useReveal";

export default function Ingredients() {
  const ref = useReveal();
  return (
    <section
      id="ingredients"
      data-testid="ingredients-section"
      ref={ref}
      className="relative py-20 md:py-28 bg-[#1B1B1B] text-[#F6F1EA] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="max-w-2xl">
          <div className="reveal flex items-center gap-3">
            <span className="eyebrow" style={{ color: "#C8A876" }}>
              Why it works
            </span>
            <span className="h-px w-10 bg-[#C8A876]/60" />
          </div>
          <h2
            data-testid="ingredients-title"
            className="reveal font-display text-[38px] md:text-[52px] leading-[1.06] mt-5"
            style={{ transitionDelay: "80ms" }}
          >
            Every ingredient,
            <br />
            <span className="italic text-[#B79ED6]">quietly chosen.</span>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-[#C8A876]/25">
          {INGREDIENTS.map((i, idx) => (
            <div
              key={i.name}
              data-testid={`ingredient-${idx}`}
              className="reveal group relative py-8 md:py-10 border-b border-[#C8A876]/25 md:border-r md:[&:nth-child(3n)]:border-r-0"
              style={{ transitionDelay: `${idx * 60}ms` }}
            >
              <div className="flex items-center gap-4">
                <span className="font-display italic text-[#C8A876] text-[22px] w-8">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div>
                  <div className="text-[15px] md:text-[17px] tracking-[0.02em] text-[#F6F1EA]">
                    {i.name}
                  </div>
                  <div className="mt-1 text-[12px] tracking-[0.24em] uppercase text-[#F6F1EA]/60">
                    {i.note}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
