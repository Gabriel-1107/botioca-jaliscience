import { MapPin, Phone, Clock, Star, ExternalLink, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLocations } from "@/hooks/useLocations";
import { useInView } from "@/hooks/useInView";
import { useApp } from "@/context/AppContext";

function mapsUrl(location: { name?: string | null; address?: string | null; city?: string | null; state?: string | null }): string {
  const q = [location.name, location.address, location.city, location.state].filter(Boolean).join(", ");
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

function LocationCardSkeleton() {
  return (
    <div className="bg-white dark:bg-[#231F1A] rounded-2xl p-6 shadow-card">
      <div className="skeleton h-4 w-28 rounded mb-4" />
      <div className="skeleton h-6 w-3/4 rounded mb-3" />
      <div className="skeleton h-4 w-full rounded mb-2" />
      <div className="skeleton h-4 w-2/3 rounded mb-4" />
      <div className="skeleton h-10 w-full rounded-xl" />
    </div>
  );
}

export default function LocationsSection() {
  const { t } = useApp();
  const { data: locations, isLoading, isError } = useLocations();
  const { ref, inView } = useInView();

  return (
    <section id="sucursales" className="py-24 bg-botica-cream" ref={ref as any}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-12 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <div className="inline-flex items-center gap-2 bg-botica-green-xs text-botica-green font-body text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-4">
            <MapPin size={12} aria-hidden="true" />
            {t.locations.badge}
          </div>
          <h2 className="section-title mb-4">{t.locations.title}</h2>
          <p className="section-subtitle max-w-xl mx-auto">{t.locations.subtitle}</p>
        </div>

        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => <LocationCardSkeleton key={i} />)}
          </div>
        )}

        {isError && (
          <div className="text-center py-12" role="alert">
            <MapPin className="text-botica-green/30 mx-auto mb-3" size={40} aria-hidden="true" />
            <p className="font-heading text-lg text-botica-bark">{t.locations.errTitle}</p>
            <p className="font-body text-sm text-botica-stone mt-1">{t.locations.errPhone}</p>
          </div>
        )}

        {!isLoading && !isError && (!locations || locations.length === 0) && (
          <div className="text-center py-12">
            <MapPin className="text-botica-green/30 mx-auto mb-3" size={40} aria-hidden="true" />
            <p className="font-body text-botica-stone">{t.locations.empty}</p>
          </div>
        )}

        {!isLoading && !isError && locations && locations.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger">
            {locations.map((loc, i) => (
              <article
                key={loc.id}
                className={`card-location reveal ${inView ? "is-visible" : ""}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className={`h-1.5 w-full ${loc.is_primary ? "bg-botica-gold" : "bg-botica-green"}`} />
                <div className="p-6">
                  {loc.is_primary && (
                    <div className="flex items-center gap-1.5 mb-3">
                      <Star size={12} className="text-botica-gold fill-botica-gold" aria-hidden="true" />
                      <span className="font-body text-xs font-semibold text-botica-gold uppercase tracking-wide">
                        {t.locations.primary}
                      </span>
                    </div>
                  )}
                  <h3 className="font-heading text-lg font-semibold text-botica-bark mb-1 leading-snug">
                    {loc.name ?? `Botica Jaliscience — ${loc.city}`}
                  </h3>
                  {loc.description && (
                    <p className="font-body text-sm text-botica-stone leading-relaxed mb-4">{loc.description}</p>
                  )}
                  <div className="flex flex-col gap-3 mt-3">
                    {(loc.address || loc.city) && (
                      <div className="flex items-start gap-2.5 text-botica-stone">
                        <MapPin size={14} className="mt-0.5 shrink-0 text-botica-green" aria-hidden="true" />
                        <p className="font-body text-sm leading-snug">
                          {[loc.address, loc.city, loc.state].filter(Boolean).join(", ")}
                        </p>
                      </div>
                    )}
                    {loc.phone && (
                      <a href={`tel:${loc.phone.replace(/\s/g, "")}`}
                         className="flex items-center gap-2.5 text-botica-stone hover:text-botica-green transition-colors cursor-pointer">
                        <Phone size={14} className="shrink-0 text-botica-green" aria-hidden="true" />
                        <span className="font-body text-sm">{loc.phone}</span>
                      </a>
                    )}
                    {loc.hours_text && (
                      <div className="flex items-start gap-2.5 text-botica-stone">
                        <Clock size={14} className="mt-0.5 shrink-0 text-botica-green" aria-hidden="true" />
                        <p className="font-body text-sm leading-snug">{loc.hours_text}</p>
                      </div>
                    )}
                  </div>
                  <div className="mt-5 flex gap-2">
                    {loc.phone && (
                      <a href={`tel:${loc.phone.replace(/\s/g, "")}`}
                         className="flex-1 btn-primary text-sm py-2.5 justify-center">
                        <Phone size={13} aria-hidden="true" />
                        {t.locations.call}
                      </a>
                    )}
                    <a
                      href={mapsUrl(loc)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 btn-outline text-sm py-2.5 justify-center"
                      aria-label="Ver en Google Maps"
                    >
                      <ExternalLink size={13} aria-hidden="true" />
                      {t.locations.map}
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className={`mt-10 text-center transition-all duration-700 delay-300 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          <Link to="/sucursales" className="btn-outline inline-flex items-center gap-2">
            {t.locations.viewAll}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
