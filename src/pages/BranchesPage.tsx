import { Link } from "react-router-dom";
import { MapPin, Phone, Clock, Star, ExternalLink, ChevronLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLocations } from "@/hooks/useLocations";
import { useInView } from "@/hooks/useInView";
import { useApp } from "@/context/AppContext";
import type { ApiLocation } from "@/api/types/location";

function mapsUrl(loc: ApiLocation): string {
  const q = [loc.name, loc.address, loc.city, loc.state].filter(Boolean).join(", ");
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

function Skeleton() {
  return (
    <div className="bg-white dark:bg-[#231F1A] rounded-2xl shadow-card overflow-hidden">
      <div className="skeleton h-1.5 w-full" />
      <div className="p-6">
        <div className="skeleton h-4 w-24 rounded mb-4" />
        <div className="skeleton h-6 w-3/4 rounded mb-3" />
        <div className="skeleton h-4 w-full rounded mb-2" />
        <div className="skeleton h-4 w-2/3 rounded mb-2" />
        <div className="skeleton h-4 w-1/2 rounded mb-5" />
        <div className="flex gap-2">
          <div className="skeleton flex-1 h-10 rounded-xl" />
          <div className="skeleton flex-1 h-10 rounded-xl" />
        </div>
      </div>
    </div>
  );
}

function LocationCard({ loc, index }: { loc: ApiLocation; index: number }) {
  const { t } = useApp();
  const { ref, inView } = useInView(0.08);

  return (
    <article
      ref={ref as any}
      className={`bg-white dark:bg-[#231F1A] rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-500 overflow-hidden
                  ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className={`h-1.5 w-full ${loc.is_primary ? "bg-botica-gold" : "bg-botica-green"}`} />

      <div className="p-7">
        {loc.is_primary && (
          <div className="flex items-center gap-1.5 mb-3">
            <Star size={13} className="text-botica-gold fill-botica-gold" aria-hidden="true" />
            <span className="font-body text-xs font-semibold text-botica-gold uppercase tracking-wide">
              {t.branchesPage.primary}
            </span>
          </div>
        )}

        <h2 className="font-heading text-xl font-semibold text-botica-bark mb-2 leading-snug">
          {loc.name ?? `Botica Jaliscience — ${loc.city}`}
        </h2>

        {loc.description && (
          <p className="font-body text-sm text-botica-stone leading-relaxed mb-5">{loc.description}</p>
        )}

        <ul className="flex flex-col gap-4 mb-6">
          {(loc.address || loc.city) && (
            <li className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-botica-green-xs flex items-center justify-center shrink-0 mt-0.5">
                <MapPin size={14} className="text-botica-green" aria-hidden="true" />
              </div>
              <div>
                <p className="font-body text-xs text-botica-stone uppercase tracking-widest mb-0.5">{t.branchesPage.addrLabel}</p>
                <p className="font-body text-sm text-botica-bark leading-snug">
                  {[loc.address, loc.city, loc.state, loc.country_code === "MX" ? "México" : loc.country_code]
                    .filter(Boolean).join(", ")}
                </p>
              </div>
            </li>
          )}

          {loc.phone && (
            <li className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-botica-green-xs flex items-center justify-center shrink-0">
                <Phone size={14} className="text-botica-green" aria-hidden="true" />
              </div>
              <div>
                <p className="font-body text-xs text-botica-stone uppercase tracking-widest mb-0.5">{t.branchesPage.phoneLabel}</p>
                <a
                  href={`tel:${loc.phone.replace(/\s/g, "")}`}
                  className="font-body text-sm text-botica-bark hover:text-botica-green transition-colors cursor-pointer"
                >
                  {loc.phone}
                </a>
              </div>
            </li>
          )}

          {loc.hours_text && (
            <li className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-botica-green-xs flex items-center justify-center shrink-0">
                <Clock size={14} className="text-botica-green" aria-hidden="true" />
              </div>
              <div>
                <p className="font-body text-xs text-botica-stone uppercase tracking-widest mb-0.5">{t.branchesPage.hoursLabel}</p>
                <p className="font-body text-sm text-botica-bark leading-snug">{loc.hours_text}</p>
              </div>
            </li>
          )}
        </ul>

        <div className="flex gap-3 flex-wrap">
          {loc.phone && (
            <a href={`tel:${loc.phone.replace(/\s/g, "")}`}
               className="flex-1 min-w-[120px] btn-primary text-sm py-2.5 justify-center">
              <Phone size={14} aria-hidden="true" />
              {t.branchesPage.callBtn}
            </a>
          )}
          <a
            href={mapsUrl(loc)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-w-[120px] btn-outline text-sm py-2.5 justify-center"
          >
            <ExternalLink size={14} aria-hidden="true" />
            {t.branchesPage.mapsBtn}
          </a>
        </div>

        <div className="mt-3">
          <a
            href="https://wa.me/523343575563"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 font-body text-sm font-medium
                       text-botica-stone hover:text-botica-green border border-botica-beige dark:border-[#3A3228] hover:border-botica-green
                       rounded-xl py-2.5 transition-all duration-150 cursor-pointer"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.121.556 4.111 1.523 5.84L0 24l6.302-1.499A11.942 11.942 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.809 9.809 0 01-5.005-1.373l-.358-.214-3.724.886.924-3.635-.234-.374A9.783 9.783 0 012.182 12C2.182 6.58 6.58 2.182 12 2.182S21.818 6.58 21.818 12 17.42 21.818 12 21.818z"/>
            </svg>
            {t.branchesPage.waBtn}
          </a>
        </div>
      </div>
    </article>
  );
}

export default function BranchesPage() {
  const { t } = useApp();
  const { data: locations, isLoading, isError } = useLocations();

  return (
    <div className="min-h-screen bg-botica-cream">
      <Navbar />

      {/* Page hero */}
      <div className="bg-gradient-to-br from-botica-beige via-botica-cream to-botica-green-xs dark:from-[#231F1A] dark:via-[#1A1612] dark:to-[#1A2820] pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 font-body text-sm text-botica-stone hover:text-botica-green transition-colors mb-6 cursor-pointer"
          >
            <ChevronLeft size={16} aria-hidden="true" />
            {t.back}
          </Link>

          <div className="inline-flex items-center gap-2 bg-botica-green-xs text-botica-green font-body text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-4">
            <MapPin size={12} aria-hidden="true" />
            {t.branchesPage.badge}
          </div>
          <h1 className="section-title mb-3">{t.branchesPage.title}</h1>
          <p className="section-subtitle max-w-xl">{t.branchesPage.subtitle}</p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Loading */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} />)}
          </div>
        )}

        {/* Error */}
        {isError && (
          <div className="flex flex-col items-center gap-3 py-20 text-center" role="alert">
            <MapPin className="text-botica-green/30" size={52} aria-hidden="true" />
            <p className="font-heading text-xl text-botica-bark">{t.branchesPage.errTitle}</p>
            <a href="tel:+523343575563" className="btn-primary mt-2">
              <Phone size={16} aria-hidden="true" />
              {t.branchesPage.errCall}
            </a>
          </div>
        )}

        {/* Empty */}
        {!isLoading && !isError && (!locations || locations.length === 0) && (
          <div className="flex flex-col items-center gap-3 py-20 text-center">
            <MapPin className="text-botica-green/30" size={52} aria-hidden="true" />
            <p className="font-heading text-xl text-botica-bark">{t.branchesPage.empty}</p>
          </div>
        )}

        {/* Grid */}
        {!isLoading && !isError && locations && locations.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {locations.map((loc, i) => (
              <LocationCard key={loc.id} loc={loc} index={i} />
            ))}
          </div>
        )}

        {/* Shipping banner */}
        <div className="mt-16 bg-botica-gold-lt dark:bg-[#2C2518] border border-botica-gold/30 rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="w-12 h-12 rounded-2xl bg-botica-gold flex items-center justify-center shrink-0">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" aria-hidden="true">
              <rect x="1" y="3" width="15" height="13" rx="1"/>
              <path d="M16 8h4l3 5v3h-7V8z"/>
              <circle cx="5.5" cy="18.5" r="2.5"/>
              <circle cx="18.5" cy="18.5" r="2.5"/>
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="font-heading text-lg font-semibold text-botica-bark mb-1">
              {t.branchesPage.shipTitle}
            </h3>
            <p className="font-body text-sm text-botica-stone">{t.branchesPage.shipDesc}</p>
          </div>
          <a
            href="https://wa.me/523343575563"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold text-sm whitespace-nowrap"
          >
            {t.branchesPage.shipCta}
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}
