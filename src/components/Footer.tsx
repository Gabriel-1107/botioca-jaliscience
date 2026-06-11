import { Link } from "react-router-dom";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { useApp } from "@/context/AppContext";
import Logo from "./Logo";

export default function Footer() {
  const { t } = useApp();
  const { data: settings } = useSiteSettings();
  const year   = new Date().getFullYear();
  const social = settings?.social;
  const flags  = settings?.visibility_flags;
  const phone  = settings?.phone;

  const NAV_LINKS = [
    { to: "/",           label: t.nav.home },
    { to: "/productos",  label: t.nav.products },
    { to: "/sucursales", label: t.nav.branches },
    { to: "/#contacto",  label: t.nav.contact },
  ];

  const BRANCHES = ["San Antonio Tlayacapan", "Ajijic", "Chapala"];

  return (
    <footer className="bg-botica-bark text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-botica-gold/40 to-transparent mb-12" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Logo variant="white" imgClassName="h-10 mb-4" />
            <p className="font-body text-white/60 text-sm leading-relaxed mb-3 max-w-xs">
              {t.footer.desc}
            </p>
            <p className="font-body text-xs text-botica-gold/80 uppercase tracking-widest mb-3">{t.footer.since}</p>
            {phone && flags?.phone !== false && (
              <a href={`tel:${phone}`} className="font-body text-sm text-botica-green hover:text-white transition-colors block">
                {phone}
              </a>
            )}
            {settings?.email && flags?.email !== false && (
              <a href={`mailto:${settings.email}`} className="font-body text-sm text-white/50 hover:text-white transition-colors block mt-1">
                {settings.email}
              </a>
            )}
          </div>

          {/* Sucursales */}
          <div>
            <h4 className="font-heading font-semibold text-white text-sm mb-4">{t.footer.branches}</h4>
            <ul className="flex flex-col gap-2">
              {BRANCHES.map((s) => (
                <li key={s}>
                  <Link to="/sucursales" className="font-body text-sm text-white/55 hover:text-botica-green transition-colors cursor-pointer">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Nav + Social */}
          <div>
            <h4 className="font-heading font-semibold text-white text-sm mb-4">{t.footer.nav}</h4>
            <ul className="flex flex-col gap-2 mb-6">
              {NAV_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="font-body text-sm text-white/55 hover:text-botica-green transition-colors cursor-pointer">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Social icons */}
            <div className="flex items-center gap-2.5">
              {social?.facebook && flags?.facebook !== false && (
                <a href={social.facebook} target="_blank" rel="noopener noreferrer"
                   className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#1877F2] flex items-center justify-center transition-all duration-200 cursor-pointer"
                   aria-label="Facebook">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
              )}
              {social?.instagram && flags?.instagram !== false && (
                <a href={social.instagram} target="_blank" rel="noopener noreferrer"
                   className="w-9 h-9 rounded-lg bg-white/10 hover:bg-gradient-to-br hover:from-[#f09433] hover:to-[#bc1888] flex items-center justify-center transition-all duration-200 cursor-pointer"
                   aria-label="Instagram">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                  </svg>
                </a>
              )}
              {settings?.whatsapp && flags?.whatsapp !== false && (
                <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noopener noreferrer"
                   className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#25D366] flex items-center justify-center transition-all duration-200 cursor-pointer"
                   aria-label="WhatsApp">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.121.556 4.111 1.523 5.84L0 24l6.302-1.499A11.942 11.942 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.809 9.809 0 01-5.005-1.373l-.358-.214-3.724.886.924-3.635-.234-.374A9.783 9.783 0 012.182 12C2.182 6.58 6.58 2.182 12 2.182S21.818 6.58 21.818 12 17.42 21.818 12 21.818z"/>
                  </svg>
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-xs text-white/40">
            © {year} Botica Jaliscience. {t.footer.rights}
          </p>
          <p className="font-body text-xs text-white/30">{t.footer.address}</p>
        </div>
      </div>
    </footer>
  );
}
