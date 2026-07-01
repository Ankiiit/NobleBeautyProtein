import { Instagram, Youtube } from "lucide-react";

const COLS = [
  {
    title: "Shop",
    links: ["Beauty Protein", "Bundles", "Subscribe & Save", "Gift Cards"],
  },
  {
    title: "Learn",
    links: ["Our Science", "Ingredients", "Journal", "Rituals"],
  },
  {
    title: "Support",
    links: ["Contact", "Shipping", "Returns", "FAQ"],
  },
];

export default function Footer() {
  return (
    <footer
      data-testid="site-footer"
      className="relative bg-[#1B1B1B] text-[#F6F1EA] pt-20 pb-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <div className="font-display text-[32px] tracking-[0.28em] text-[#C8A876]">
              NOBLE
            </div>
            <p className="mt-5 max-w-sm text-[14px] leading-[1.7] text-[#F6F1EA]/70">
              Beauty protein, quietly crafted. Formulated with hydrolysed collagen and
              grass-fed whey to help you nourish, strengthen and glow — from within.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <a
                data-testid="footer-instagram"
                href="#"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-[#C8A876]/50 flex items-center justify-center hover:bg-[#C8A876] hover:text-[#1B1B1B] transition-colors"
              >
                <Instagram size={16} strokeWidth={1.4} />
              </a>
              <a
                data-testid="footer-youtube"
                href="#"
                aria-label="YouTube"
                className="w-10 h-10 rounded-full border border-[#C8A876]/50 flex items-center justify-center hover:bg-[#C8A876] hover:text-[#1B1B1B] transition-colors"
              >
                <Youtube size={16} strokeWidth={1.4} />
              </a>
            </div>
          </div>

          {COLS.map((c) => (
            <div key={c.title} className="md:col-span-2">
              <div className="text-[11px] tracking-[0.28em] uppercase text-[#C8A876]">
                {c.title}
              </div>
              <ul className="mt-5 space-y-3">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-[13px] text-[#F6F1EA]/75 hover:text-[#B79ED6] transition-colors"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="md:col-span-1" />
        </div>

        <div className="mt-16 pt-6 border-t border-[#C8A876]/25 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-[11px] tracking-[0.24em] uppercase text-[#F6F1EA]/50">
            © {new Date().getFullYear()} Noble · Beauty from within
          </div>
          <div className="flex items-center gap-6 text-[11px] tracking-[0.24em] uppercase text-[#F6F1EA]/50">
            <a href="#" className="hover:text-[#B79ED6]">Privacy</a>
            <a href="#" className="hover:text-[#B79ED6]">Terms</a>
            <a href="#" className="hover:text-[#B79ED6]">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
