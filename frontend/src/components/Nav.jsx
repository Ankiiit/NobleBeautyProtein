import { useEffect, useState } from "react";
import { Search, User, ShoppingBag, Menu, X } from "lucide-react";

const LINKS = [
  { label: "Shop", href: "#shop" },
  { label: "Benefits", href: "#benefits" },
  { label: "Ingredients", href: "#ingredients" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="site-nav"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-xl bg-[#F6F1EA]/85 border-b border-[#C8A876]/25"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-[76px]">
        <a
          href="#top"
          data-testid="nav-brand"
          className="font-display text-[22px] md:text-[26px] tracking-[0.28em] text-[#C8A876]"
        >
          NOBLE
        </a>

        <nav className="hidden md:flex items-center gap-10">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              data-testid={`nav-link-${l.label.toLowerCase()}`}
              className="text-[12px] uppercase tracking-[0.24em] text-[#1B1B1B]/80 hover:text-[#8F72C0] transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <button
            data-testid="nav-account"
            aria-label="Account"
            className="hidden sm:inline-flex text-[#1B1B1B]/70 hover:text-[#8F72C0] transition-colors"
          >
            <User size={18} strokeWidth={1.4} />
          </button>
          <button
            data-testid="nav-search"
            aria-label="Search"
            className="hidden sm:inline-flex text-[#1B1B1B]/70 hover:text-[#8F72C0] transition-colors"
          >
            <Search size={18} strokeWidth={1.4} />
          </button>
          <button
            data-testid="nav-cart"
            aria-label="Cart"
            className="relative text-[#1B1B1B]/70 hover:text-[#8F72C0] transition-colors"
          >
            <ShoppingBag size={19} strokeWidth={1.4} />
            <span className="absolute -top-1.5 -right-2 min-w-[16px] h-[16px] px-1 rounded-full bg-[#8F72C0] text-[10px] text-white flex items-center justify-center">
              0
            </span>
          </button>
          <button
            data-testid="nav-menu-toggle"
            aria-label="Menu"
            className="md:hidden text-[#1B1B1B]"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div
          data-testid="mobile-menu"
          className="md:hidden bg-[#F6F1EA] border-t border-[#C8A876]/25"
        >
          <div className="px-6 py-5 flex flex-col gap-4">
            {LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-[13px] uppercase tracking-[0.24em] text-[#1B1B1B]/80"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
