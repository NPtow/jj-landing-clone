import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "Кандидатам", href: "#candidates" },
  { label: "Компаниям", href: "#companies" },
  { label: "Цены", href: "#pricing" },
  { label: "Вакансии", href: "#careers" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={[
        "fixed inset-x-0 top-0 z-[100] w-full",
        "transition-[background-color,backdrop-filter,border-color] duration-150 ease-out",
        scrolled
          ? "bg-[hsl(60,33%,98%)]/95 backdrop-blur-md border-b border-[#111]/[0.06]"
          : "bg-[hsl(60,33%,98%)] border-b border-transparent",
      ].join(" ")}
    >
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between px-5 md:px-8">
        {/* Logo */}
        <a
          href="/"
          className="relative z-30 shrink-0"
          aria-label="Jack & Jill home"
        >
          <img
            src="/assets/images/a4e4842b3b41.svg"
            alt="Jack & Jill"
            width={80}
            height={14}
            className="block"
          />
        </a>

        {/* Desktop center nav */}
        <nav
          className="absolute left-1/2 z-20 hidden -translate-x-1/2 items-center gap-1.5 md:flex"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="rounded-[5px] px-3.5 py-1.5 text-sm font-medium tracking-tight text-[#111]/72 transition-colors duration-150 hover:bg-[#111]/[0.04] hover:text-[#111]/90"
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Desktop auth */}
        <div className="hidden items-center gap-2 md:flex">
          <a
            href="#login"
            className="inline-flex items-center rounded-full border border-[#111]/15 px-5 py-2 text-sm font-medium tracking-tight text-[#111]/72 transition-colors duration-150 hover:border-[#111]/25 hover:text-[#111]/86"
          >
            Войти
          </a>
          <a
            href="#signup"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#111] px-5 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#333]"
          >
            Регистрация
          </a>
        </div>

        {/* Mobile: sign-up pill + hamburger */}
        <div className="flex items-center gap-3 md:hidden">
          <a
            href="#signup"
            className="inline-flex h-8 items-center justify-center rounded-full bg-[#111] px-4 text-xs font-medium text-white"
          >
            Регистрация
          </a>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="relative z-30 flex h-8 w-8 flex-col items-center justify-center gap-[5px]"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            <span
              className={`block h-[1.5px] w-4 rounded-full bg-[#111] transition-transform duration-200 origin-center ${
                mobileOpen ? "translate-y-[3.25px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[1.5px] w-4 rounded-full bg-[#111] transition-transform duration-200 origin-center ${
                mobileOpen ? "-translate-y-[3.25px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#111]/[0.06] bg-[hsl(60,33%,98%)] md:hidden"
          >
            <nav className="flex flex-col gap-1 px-5 py-4">
              {NAV_LINKS.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium tracking-tight text-[#111]/72 transition-colors hover:bg-[#111]/[0.04]"
                >
                  {label}
                </a>
              ))}
              <a
                href="#login"
                onClick={() => setMobileOpen(false)}
                className="mt-2 rounded-lg px-3 py-2.5 text-sm font-medium tracking-tight text-[#111]/72 transition-colors hover:bg-[#111]/[0.04]"
              >
                Log in
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
