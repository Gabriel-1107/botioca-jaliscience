import { useCategories } from "@/hooks/useCategories";
import { useInView } from "@/hooks/useInView";
import { useApp } from "@/context/AppContext";

const CATEGORY_ICONS: Record<string, JSX.Element> = {
  "cuidado-facial": (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="12" cy="8" r="5"/>
      <path d="M9 14.5c-.5 1-1.5 2.5-1.5 4a4.5 4.5 0 009 0c0-1.5-1-3-1.5-4M12 13v2"/>
    </svg>
  ),
  "proteccion-solar": (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="12" cy="12" r="4"/>
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
    </svg>
  ),
  hidratacion: (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M12 2s-7 7-7 12a7 7 0 0014 0c0-5-7-12-7-12z"/>
    </svg>
  ),
  "limpieza-facial": (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
    </svg>
  ),
  tratamientos: (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M12 22V12m0 0l-4-4m4 4l4-4M4 6h16M4 10h16"/>
    </svg>
  ),
};

const DEFAULT_ICON = (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
    <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
  </svg>
);

const COLORS: Record<string, { bg: string; icon: string; border: string }> = {
  "cuidado-facial":   { bg: "bg-botica-green-xs",  icon: "text-botica-green",   border: "hover:border-botica-green" },
  "proteccion-solar": { bg: "bg-amber-50 dark:bg-[#2C2018]", icon: "text-amber-600 dark:text-amber-400", border: "hover:border-amber-400" },
  hidratacion:        { bg: "bg-sky-50 dark:bg-[#1A2030]",   icon: "text-sky-500 dark:text-sky-400",     border: "hover:border-sky-400" },
  "limpieza-facial":  { bg: "bg-rose-50 dark:bg-[#2C1A1E]",  icon: "text-rose-500 dark:text-rose-400",   border: "hover:border-rose-400" },
  tratamientos:       { bg: "bg-botica-earth-lt",  icon: "text-botica-earth",   border: "hover:border-botica-earth" },
};

function CategoryCardSkeleton() {
  return (
    <div className="bg-white dark:bg-[#231F1A] rounded-2xl p-6 shadow-card border border-transparent">
      <div className="skeleton w-14 h-14 rounded-xl mb-4" />
      <div className="skeleton h-5 w-3/4 rounded mb-2" />
      <div className="skeleton h-4 w-full rounded mb-1" />
      <div className="skeleton h-4 w-2/3 rounded" />
    </div>
  );
}

export default function CategoriesSection() {
  const { t } = useApp();
  const { data: categories, isLoading, isError } = useCategories();
  const { ref, inView } = useInView();

  return (
    <section id="categorias" className="py-24 bg-botica-beige" ref={ref as any}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-12 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <div className="inline-flex items-center gap-2 bg-white/60 dark:bg-[#2C2720]/60 text-botica-green font-body text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-4">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
              <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
            </svg>
            {t.categories.badge}
          </div>
          <h2 className="section-title mb-4">{t.categories.title}</h2>
          <p className="section-subtitle max-w-xl mx-auto">{t.categories.subtitle}</p>
        </div>

        {isLoading && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {Array.from({ length: 5 }).map((_, i) => <CategoryCardSkeleton key={i} />)}
          </div>
        )}

        {isError && (
          <p className="text-center font-body text-sm text-botica-stone py-8" role="alert">
            {t.categories.errTitle}
          </p>
        )}

        {!isLoading && !isError && (!categories || categories.length === 0) && (
          <p className="text-center font-body text-sm text-botica-stone py-8">{t.categories.empty}</p>
        )}

        {!isLoading && !isError && categories && categories.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 stagger">
            {categories.map((cat, i) => {
              const c    = COLORS[cat.slug] ?? { bg: "bg-botica-green-xs", icon: "text-botica-green", border: "hover:border-botica-green" };
              const icon = CATEGORY_ICONS[cat.slug] ?? DEFAULT_ICON;
              return (
                <button
                  key={cat.id}
                  className={`reveal ${inView ? "is-visible" : ""} group bg-white dark:bg-[#231F1A] rounded-2xl p-6 shadow-card border-2 border-transparent ${c.border}
                               transition-all duration-300 text-left cursor-pointer hover:-translate-y-1 hover:shadow-card-hover
                               focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-botica-green focus-visible:ring-offset-2`}
                  style={{ transitionDelay: `${i * 80}ms` }}
                  onClick={() => document.getElementById("productos")?.scrollIntoView({ behavior: "smooth" })}
                  aria-label={`Ver productos de ${cat.name}`}
                >
                  <div className={`w-14 h-14 rounded-xl ${c.bg} ${c.icon} flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110`}>
                    {icon}
                  </div>
                  <h3 className="font-heading text-sm font-semibold text-botica-bark leading-snug mb-1 group-hover:text-botica-green transition-colors">
                    {cat.name}
                  </h3>
                  {cat.description && (
                    <p className="font-body text-xs text-botica-stone leading-relaxed line-clamp-2">
                      {cat.description}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
