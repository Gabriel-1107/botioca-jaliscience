import { useInView } from "@/hooks/useInView";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { useApp } from "@/context/AppContext";

function FacebookIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.121.556 4.111 1.523 5.84L0 24l6.302-1.499A11.942 11.942 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.809 9.809 0 01-5.005-1.373l-.358-.214-3.724.886.924-3.635-.234-.374A9.783 9.783 0 012.182 12C2.182 6.58 6.58 2.182 12 2.182S21.818 6.58 21.818 12 17.42 21.818 12 21.818z"/>
    </svg>
  );
}

export default function SocialSection() {
  const { t } = useApp();
  const { data: settings, isLoading } = useSiteSettings();
  const { ref, inView } = useInView();

  const social = settings?.social;
  const flags  = settings?.visibility_flags;
  const wa     = settings?.whatsapp;
  const phone  = settings?.phone;

  const showFb = !!(social?.facebook  && flags?.facebook  !== false);
  const showIg = !!(social?.instagram && flags?.instagram !== false);
  const showWa = !!(wa && flags?.whatsapp !== false);
  const showPh = !!(phone && flags?.phone !== false);

  return (
    <section id="contacto" ref={ref as any} className="py-24 bg-gradient-to-br from-botica-green to-[#2a5540]">
      {/* Decorative */}
      <div className="absolute pointer-events-none inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-botica-gold/10 blur-3xl" />
      </div>

      <div className="relative max-w-5xl mx-auto px-6 text-center">
        <div className={`transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <div className="inline-flex items-center gap-2 bg-white/15 text-white font-body text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
            </svg>
            {t.social.badge}
          </div>

          <h2 className="font-heading text-3xl md:text-4xl font-semibold text-white mb-4 leading-tight">
            {t.social.title}
          </h2>
          <p className="font-body text-white/75 text-lg leading-relaxed mb-10 max-w-xl mx-auto">
            {t.social.body}
          </p>
        </div>

        {/* Stats */}
        <div className={`flex flex-wrap justify-center gap-5 mb-10 transition-all duration-700 delay-100 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          {[
            { value: "3,700", label: t.social.statFb },
            { value: "834",   label: t.social.statIg },
            { value: "+130",  label: t.social.statYrs },
          ].map((s) => (
            <div key={s.label} className="bg-white/10 backdrop-blur-sm rounded-2xl px-8 py-5 text-white min-w-[140px]">
              <p className="font-heading text-3xl font-bold">{s.value}</p>
              <p className="font-body text-sm text-white/65 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Social buttons */}
        {!isLoading && (
          <div className={`flex flex-wrap justify-center gap-4 transition-all duration-700 delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            {showFb && social?.facebook && (
              <a href={social.facebook} target="_blank" rel="noopener noreferrer"
                 className="inline-flex items-center gap-2.5 bg-[#1877F2] text-white font-body font-semibold
                            px-6 py-3 rounded-xl hover:bg-[#1560d0] hover:-translate-y-0.5 transition-all duration-150
                            cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                 aria-label="Botica Jaliscience en Facebook">
                <FacebookIcon />
                Facebook
              </a>
            )}
            {showIg && social?.instagram && (
              <a href={social.instagram} target="_blank" rel="noopener noreferrer"
                 className="inline-flex items-center gap-2.5 text-white font-body font-semibold
                            px-6 py-3 rounded-xl hover:opacity-90 hover:-translate-y-0.5 transition-all duration-150
                            cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                 style={{ background: "linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)" }}
                 aria-label="Botica Jaliscience en Instagram">
                <InstagramIcon />
                Instagram
              </a>
            )}
            {/* TikTok */}
            <a href="https://www.tiktok.com/@boticajalisciense" target="_blank" rel="noopener noreferrer"
               className="inline-flex items-center gap-2.5 bg-black text-white font-body font-semibold
                          px-6 py-3 rounded-xl hover:bg-zinc-800 hover:-translate-y-0.5 transition-all duration-150
                          cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
               aria-label="Botica Jaliscience en TikTok">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.77a4.85 4.85 0 01-1.01-.08z"/>
              </svg>
              TikTok
            </a>
            {showWa && wa && (
              <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer"
                 className="inline-flex items-center gap-2.5 bg-[#25D366] text-white font-body font-semibold
                            px-6 py-3 rounded-xl hover:bg-[#1eb55a] hover:-translate-y-0.5 transition-all duration-150
                            cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                 aria-label="Contactar por WhatsApp">
                <WhatsAppIcon />
                {t.social.wa}
              </a>
            )}
            {showPh && phone && (
              <a href={`tel:${phone}`}
                 className="inline-flex items-center gap-2.5 bg-white/20 text-white font-body font-semibold
                            px-6 py-3 rounded-xl hover:bg-white/30 hover:-translate-y-0.5 transition-all duration-150
                            cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.63A2 2 0 012.18 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.02 6.02l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                </svg>
                {phone}
              </a>
            )}
          </div>
        )}

        {isLoading && (
          <div className="flex justify-center gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="skeleton h-12 w-32 rounded-xl bg-white/20" />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
