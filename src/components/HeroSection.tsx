import { useEffect, useRef } from "react";
import Logo from "./Logo";
import { useApp } from "@/context/AppContext";
import { BackgroundGradientAnimation } from "@/components/ui/background-gradient-animation";

export default function HeroSection() {
  const { t, theme } = useApp();
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const timeout = setTimeout(() => {
      heroRef.current
        ?.querySelectorAll(".hero-line")
        .forEach((el) => el.classList.add("is-visible"));
    }, 50);
    return () => clearTimeout(timeout);
  }, []);

  const isDark = theme === "dark";

  // Palette derived from brand tokens: green #3D7A5F, gold #C8A84B, cream #F0EBE0
  const gradientProps = isDark
    ? {
        gradientBackgroundStart: "rgb(20, 32, 26)",   // deep forest green
        gradientBackgroundEnd:   "rgb(18, 15, 12)",   // very dark warm brown
        firstColor:    "61, 122, 95",                 // botica-green
        secondColor:   "200, 168, 75",                // botica-gold
        thirdColor:    "109, 184, 146",               // lighter green
        fourthColor:   "40, 65, 52",                  // deep forest
        fifthColor:    "61, 122, 95",                 // green
        pointerColor:  "200, 168, 75",                // gold cursor
        blendingValue: "hard-light",
      }
    : {
        gradientBackgroundStart: "rgb(240, 235, 224)", // cream #F0EBE0
        gradientBackgroundEnd:   "rgb(234, 242, 235)", // green-cream #EAF2EB
        firstColor:    "61, 122, 95",                  // botica-green
        secondColor:   "200, 168, 75",                 // botica-gold
        thirdColor:    "109, 184, 146",                // lighter green
        fourthColor:   "250, 245, 240",                // near-cream
        fifthColor:    "200, 168, 75",                 // gold
        pointerColor:  "61, 122, 95",                  // green cursor
        blendingValue: "soft-light",
      };

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Animated gradient background */}
      <BackgroundGradientAnimation
        {...gradientProps}
        interactive={false}
        containerClassName="!absolute !inset-0 !h-full !w-full"
        className="hidden"
      />

      {/* Heritage leaf motif */}
      <div className="absolute top-0 right-0 w-80 md:w-[440px] opacity-[0.07] pointer-events-none select-none z-10" aria-hidden="true">
        <svg viewBox="0 0 440 440" fill="none">
          <path d="M420 20C420 20 350 200 210 250C70 300 20 420 20 420C20 420 190 355 280 215C370 75 420 20 420 20Z" fill="#3D7A5F"/>
          <path d="M380 60C380 60 320 210 200 255C80 300 40 400 40 400C40 400 180 340 260 210C340 80 380 60 380 60Z" fill="#C8A84B" opacity="0.4"/>
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
        {/* Left: Content */}
        <div>
          <div className="hero-line mb-8" style={{ animationDelay: "0ms" }}>
            <Logo imgClassName="h-12 md:h-14" />
          </div>

          <div className="hero-line mb-6" style={{ animationDelay: "100ms" }}>
            <span className="badge-gold inline-flex items-center gap-2">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
              {t.hero.badge}
            </span>
          </div>

          <h1
            className="hero-line font-heading text-4xl md:text-5xl lg:text-6xl font-semibold text-botica-bark leading-[1.12] mb-6"
            style={{ animationDelay: "180ms" }}
          >
            {t.hero.line1}
            <br />
            {t.hero.line2}
            <br />
            <span className="text-botica-green italic">{t.hero.line3a}</span>{" "}
            <span className="text-botica-gold">&amp;</span>{" "}
            <span className="text-botica-green italic">{t.hero.line3b}</span>
          </h1>

          <p
            className="hero-line font-body text-botica-stone text-lg leading-relaxed mb-8 max-w-lg"
            style={{ animationDelay: "280ms" }}
          >
            {t.hero.body}
          </p>

          <div
            className="hero-line flex flex-col sm:flex-row gap-4"
            style={{ animationDelay: "360ms" }}
          >
            <a href="/productos" className="btn-primary text-base">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
              </svg>
              {t.hero.cta1}
            </a>
            <a href="https://wa.me/523343575563" target="_blank" rel="noopener noreferrer" className="btn-gold text-base">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.121.556 4.111 1.523 5.84L0 24l6.302-1.499A11.942 11.942 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.809 9.809 0 01-5.005-1.373l-.358-.214-3.724.886.924-3.635-.234-.374A9.783 9.783 0 012.182 12C2.182 6.58 6.58 2.182 12 2.182S21.818 6.58 21.818 12 17.42 21.818 12 21.818z"/>
              </svg>
              {t.hero.cta2}
            </a>
          </div>

          {/* Stats */}
          <div className="hero-line mt-12 flex flex-wrap gap-x-8 gap-y-4" style={{ animationDelay: "460ms" }}>
            {[
              { value: t.hero.stat1v, label: t.hero.stat1l },
              { value: t.hero.stat2v, label: t.hero.stat2l },
              { value: t.hero.stat3v, label: t.hero.stat3l },
            ].map((s) => (
              <div key={s.label}>
                <p className="font-heading text-3xl font-bold text-botica-green">{s.value}</p>
                <p className="font-body text-sm text-botica-stone mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Visual card */}
        <div className="hero-line hidden lg:flex justify-center items-center" style={{ animationDelay: "200ms" }}>
          <div className="relative w-full max-w-sm">
            <div className="bg-white/90 dark:bg-[#231F1A]/90 backdrop-blur-sm rounded-3xl p-8 shadow-card-hover border border-botica-beige dark:border-[#3A3228]">
              <div className="flex justify-center mb-6">
                <Logo imgClassName="h-12" />
              </div>

              <div className="w-full h-52 rounded-2xl overflow-hidden bg-gradient-to-br from-botica-green-xs via-botica-gold-lt to-botica-beige dark:from-[#1A2820] dark:via-[#2C2518] dark:to-[#231F1A] flex items-center justify-center mb-6">
                <svg width="120" height="120" viewBox="0 0 120 120" fill="none" aria-hidden="true">
                  <circle cx="60" cy="60" r="58" fill={isDark ? "#1A2820" : "#EAF2EB"} stroke="#3D7A5F" strokeWidth="1.5"/>
                  <ellipse cx="60" cy="78" rx="28" ry="8" fill="#3D7A5F" opacity="0.15"/>
                  <rect x="36" y="64" width="48" height="14" rx="7" fill="#3D7A5F"/>
                  <path d="M48 64V44C48 38 52 34 60 34C68 34 72 38 72 44V64" stroke="#3D7A5F" strokeWidth="3" fill="none" strokeLinecap="round"/>
                  <path d="M54 48C54 44.686 56.686 42 60 42s6 2.686 6 6-2.686 6-6 6-6-2.686-6-6z" fill="#C8A84B" opacity="0.7"/>
                  <path d="M28 45C28 45 35 52 32 62C29 72 28 45 28 45Z" fill="#3D7A5F" opacity="0.3"/>
                  <path d="M92 45C92 45 85 52 88 62C91 72 92 45 92 45Z" fill="#3D7A5F" opacity="0.3"/>
                </svg>
              </div>

              <h3 className="font-heading text-lg font-semibold text-botica-bark text-center mb-2">
                {t.hero.cardTitle}
              </h3>
              <p className="font-body text-sm text-botica-stone text-center leading-relaxed mb-5">
                {t.hero.cardDesc}
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                {[t.hero.tagHealth, t.hero.tagBeauty, t.hero.tagYears].map((tag) => (
                  <span key={tag} className="badge-gold">{tag}</span>
                ))}
              </div>
            </div>

            <div className="absolute -top-4 -right-4 bg-botica-green text-white rounded-2xl px-4 py-2.5 shadow-card-hover">
              <p className="font-body text-[10px] font-semibold uppercase tracking-widest text-white/80">{t.hero.badgeCo}</p>
              <p className="font-heading text-sm font-bold">{t.hero.badgeYear}</p>
            </div>

            <div className="absolute -bottom-4 -left-4 bg-white dark:bg-[#2C2720] rounded-2xl px-4 py-2.5 shadow-card border border-botica-beige dark:border-[#3A3228]">
              <p className="font-body text-[10px] text-botica-stone uppercase tracking-widest">{t.hero.shipLabel}</p>
              <p className="font-heading text-sm font-semibold text-botica-bark">{t.hero.shipValue}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-botica-stone/50 pointer-events-none z-10">
        <span className="font-body text-[10px] uppercase tracking-widest">{t.hero.scroll}</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="animate-bounce" aria-hidden="true">
          <path d="M12 5v14M5 12l7 7 7-7"/>
        </svg>
      </div>
    </section>
  );
}
