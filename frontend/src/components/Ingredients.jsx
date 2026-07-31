import { Check, X } from "lucide-react";
import { INGREDIENTS, COMPARISON } from "@/data/content";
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

        {/* Comparison table */}
        <div data-testid="comparison-table" className="mt-12 md:mt-16">
          <div className="max-w-2xl reveal">
            <div className="flex items-center gap-3">
              <span className="eyebrow" style={{ color: "#C8A876" }}>
                Compare
              </span>
              <span className="h-px w-10 bg-[#C8A876]/60" />
            </div>
            <h3 className="font-display text-[30px] md:text-[42px] leading-[1.08] mt-5">
              Noble vs. <span className="italic text-[#B79ED6]">typical protein.</span>
            </h3>
            <p className="mt-4 text-[14px] leading-[1.7] text-[#F6F1EA]/65 max-w-lg">
              We built Noble to be the beauty-forward protein we couldn&apos;t find on the
              shelf. Here&apos;s how we compare.
            </p>
          </div>

          <div className="reveal mt-10 overflow-x-auto rounded-2xl border border-[#C8A876]/25" style={{ transitionDelay: "120ms" }}>
            <table className="w-full min-w-[560px] text-left">
              <thead>
                <tr className="bg-[#F6F1EA]/[0.04]">
                  <th className="py-4 md:py-5 px-4 md:px-8 text-[11px] tracking-[0.24em] uppercase text-[#F6F1EA]/55 font-medium">
                    Feature
                  </th>
                  <th
                    data-testid="comparison-col-noble"
                    className="py-4 md:py-5 px-3 md:px-6 text-center text-[11px] tracking-[0.24em] uppercase text-[#B79ED6] font-semibold whitespace-nowrap"
                  >
                    {COMPARISON.columns[0]}
                  </th>
                  <th
                    data-testid="comparison-col-other"
                    className="py-4 md:py-5 px-3 md:px-6 text-center text-[11px] tracking-[0.24em] uppercase text-[#F6F1EA]/55 font-medium whitespace-nowrap"
                  >
                    {COMPARISON.columns[1]}
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.rows.map((r, i) => (
                  <tr
                    key={r.label}
                    data-testid={`comparison-row-${i}`}
                    className="border-t border-[#C8A876]/15"
                  >
                    <td className="py-4 md:py-5 px-4 md:px-8 text-[13px] md:text-[14px] text-[#F6F1EA]/90">
                      {r.label}
                    </td>
                    <td className="py-4 md:py-5 px-3 md:px-6 text-center">
                      <CompCell value={r.noble} highlight />
                    </td>
                    <td className="py-4 md:py-5 px-3 md:px-6 text-center">
                      <CompCell value={r.other} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

function CompCell({ value, highlight = false }) {
  if (value === true) {
    return (
      <span
        className={`inline-flex items-center justify-center w-8 h-8 rounded-full ${
          highlight ? "bg-[#B79ED6]/20 text-[#B79ED6]" : "bg-[#F6F1EA]/10 text-[#F6F1EA]/70"
        }`}
      >
        <Check size={16} strokeWidth={2.2} />
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#F6F1EA]/[0.06] text-[#F6F1EA]/35">
        <X size={16} strokeWidth={2} />
      </span>
    );
  }
  return (
    <span className="text-[11px] tracking-[0.22em] uppercase text-[#F6F1EA]/50">
      {value}
    </span>
  );
}
