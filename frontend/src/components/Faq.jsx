import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { FAQ } from "@/data/content";
import useReveal from "@/hooks/useReveal";

export default function Faq() {
  const [open, setOpen] = useState(0);
  const ref = useReveal();

  return (
    <section
      id="faq"
      data-testid="faq-section"
      ref={ref}
      className="relative py-24 md:py-32 bg-[#F6F1EA]"
    >
      <div className="max-w-5xl mx-auto px-6 md:px-10">
        <div className="text-center md:text-left mb-14">
          <div className="reveal flex items-center gap-3 justify-center md:justify-start">
            <span className="eyebrow">Questions, answered</span>
            <span className="h-px w-10 bg-[#C8A876]/60" />
          </div>
          <h2
            className="reveal font-display text-[40px] md:text-[54px] leading-[1.05] mt-5 text-[#1B1B1B]"
            style={{ transitionDelay: "80ms" }}
          >
            The details, <span className="italic text-[#8F72C0]">refined.</span>
          </h2>
        </div>

        <div className="border-t border-[#C8A876]/30">
          {FAQ.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                data-testid={`faq-item-${i}`}
                className="reveal border-b border-[#C8A876]/30"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <button
                  data-testid={`faq-question-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="w-full flex items-center justify-between gap-6 py-6 md:py-7 text-left group"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-[22px] md:text-[26px] text-[#1B1B1B] group-hover:text-[#8F72C0] transition-colors">
                    {f.q}
                  </span>
                  <span className="shrink-0 w-9 h-9 rounded-full border border-[#C8A876]/50 flex items-center justify-center text-[#1B1B1B] group-hover:border-[#8F72C0] group-hover:text-[#8F72C0] transition-colors">
                    {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-500 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100 pb-8" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p
                      data-testid={`faq-answer-${i}`}
                      className="text-[15px] leading-[1.75] text-[#1B1B1B]/70 max-w-3xl pr-14"
                    >
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
