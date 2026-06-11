import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Moon, Sun, ShoppingCart } from "lucide-react";
import Logo from "./Logo";
import { useApp } from "@/context/AppContext";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { t, theme, toggleTheme, lang, toggleLang } = useApp();
  const { itemCount, openCart } = useCart();
  const [open, setOpen]         = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  const NAV_LINKS = [
    { to: "/",           label: t.nav.home },
    { to: "/productos",  label: t.nav.products },
    { to: "/sucursales", label: t.nav.branches },
    { to: "/#contacto",  label: t.nav.contact },
  ];

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handler, { passive: true });
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navBg = scrolled || !isHome
    ? "bg-white/95 dark:bg-[#1A1612]/95 backdrop-blur-md shadow-soft border-b border-botica-beige dark:border-[#3A3228]"
    : "bg-transparent";

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          aria-label="Botica Jaliscience — Inicio"
          className="flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-botica-green rounded-lg"
        >
          <Logo imgClassName="h-9 md:h-10" />
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((l) => {
            const active = l.to === "/" ? isHome : location.pathname.startsWith(l.to.split("#")[0]);
            return (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className={`font-body text-sm font-medium px-3 py-2 rounded-lg transition-colors duration-150 cursor-pointer ${
                    active
                      ? "text-botica-green bg-botica-green-xs"
                      : "text-botica-stone hover:text-botica-green hover:bg-botica-green-xs"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Controls */}
        <div className="flex items-center gap-2">
          {/* Language toggle */}
          <button
            onClick={toggleLang}
            className="hidden md:flex items-center font-body text-xs font-bold px-2.5 py-1.5 rounded-lg
                       text-botica-stone dark:text-[#9D8E83] border border-botica-beige dark:border-[#3A3228]
                       hover:border-botica-green hover:text-botica-green dark:hover:text-[#6DB892] dark:hover:border-[#6DB892]
                       transition-all duration-150 cursor-pointer select-none"
            aria-label={lang === "es" ? "Switch to English" : "Cambiar a Español"}
          >
            {lang === "es" ? "EN" : "ES"}
          </button>

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="hidden md:flex p-2 rounded-lg text-botica-stone dark:text-[#9D8E83]
                       hover:bg-botica-beige dark:hover:bg-[#231F1A]
                       transition-colors duration-150 cursor-pointer"
            aria-label={theme === "light" ? (lang === "es" ? "Activar modo oscuro" : "Enable dark mode") : (lang === "es" ? "Activar modo claro" : "Enable light mode")}
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          {/* Cart button — desktop */}
          <button
            onClick={openCart}
            className="relative hidden md:flex p-2 rounded-lg text-botica-stone dark:text-[#9D8E83]
                       hover:bg-botica-beige dark:hover:bg-[#231F1A]
                       transition-colors duration-150 cursor-pointer"
            aria-label={`${t.cart.title} (${itemCount} ${itemCount === 1 ? t.cart.itemCount : t.cart.itemCountPlural})`}
          >
            <ShoppingCart size={18} />
            {itemCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-botica-green text-white text-[10px] font-bold rounded-full flex items-center justify-center leading-none px-1">
                {itemCount > 99 ? "99+" : itemCount}
              </span>
            )}
          </button>

          {/* Call CTA */}
          <a
            href="tel:+523343575563"
            className="hidden md:inline-flex items-center gap-1.5 btn-primary text-sm py-2 px-4"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.63A2 2 0 012.18 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.02 6.02l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
            </svg>
            {t.nav.call}
          </a>

          {/* Mobile: lang + theme + hamburger */}
          <button
            onClick={toggleLang}
            className="md:hidden font-body text-xs font-bold px-2 py-1.5 rounded-lg
                       text-botica-stone dark:text-[#9D8E83] border border-botica-beige dark:border-[#3A3228]
                       hover:border-botica-green hover:text-botica-green transition-all duration-150 cursor-pointer"
            aria-label={lang === "es" ? "Switch to English" : "Cambiar a Español"}
          >
            {lang === "es" ? "EN" : "ES"}
          </button>

          <button
            onClick={toggleTheme}
            className="md:hidden p-2 rounded-lg text-botica-stone dark:text-[#9D8E83]
                       hover:bg-botica-beige dark:hover:bg-[#231F1A]
                       transition-colors duration-150 cursor-pointer"
            aria-label={theme === "light" ? "Modo oscuro" : "Modo claro"}
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          {/* Cart button — mobile */}
          <button
            onClick={openCart}
            className="relative md:hidden p-2 rounded-lg text-botica-stone dark:text-[#9D8E83]
                       hover:bg-botica-beige dark:hover:bg-[#231F1A]
                       transition-colors duration-150 cursor-pointer"
            aria-label={t.cart.title}
          >
            <ShoppingCart size={18} />
            {itemCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-botica-green text-white text-[10px] font-bold rounded-full flex items-center justify-center leading-none px-1">
                {itemCount > 99 ? "99+" : itemCount}
              </span>
            )}
          </button>

          <button
            className="md:hidden p-2 rounded-lg text-botica-bark dark:text-[#F0EBE0] hover:bg-botica-beige dark:hover:bg-[#231F1A] transition-colors cursor-pointer"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden bg-white dark:bg-[#231F1A] border-t border-botica-beige dark:border-[#3A3228] shadow-soft overflow-hidden transition-all duration-300 ${
          open ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div className="px-6 py-4 flex flex-col gap-1">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="font-body text-sm font-medium text-botica-bark dark:text-[#F0EBE0] hover:text-botica-green
                         px-3 py-2.5 rounded-lg hover:bg-botica-green-xs transition-colors cursor-pointer"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <a
            href="tel:+523343575563"
            className="btn-primary text-sm mt-2 justify-center"
            onClick={() => setOpen(false)}
          >
            +52 334 357 5563
          </a>
        </div>
      </div>
    </header>
  );
}
