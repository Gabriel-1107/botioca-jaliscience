import { useState } from "react";
import { ShoppingBag, AlertCircle, Tag, ArrowRight, ShoppingCart, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { useProducts } from "@/hooks/useProducts";
import { useCategories } from "@/hooks/useCategories";
import { useInView } from "@/hooks/useInView";
import { resolveImageUrl } from "@/api/http";
import { useApp } from "@/context/AppContext";
import { useCart } from "@/context/CartContext";
import type { ApiProduct } from "@/api/types/product";

function ProductCardSkeleton() {
  return (
    <div className="bg-white dark:bg-[#231F1A] rounded-2xl overflow-hidden shadow-card">
      <div className="skeleton w-full h-48" />
      <div className="p-5">
        <div className="skeleton h-3 w-20 rounded mb-3" />
        <div className="skeleton h-5 w-3/4 rounded mb-2" />
        <div className="skeleton h-4 w-full rounded mb-1" />
        <div className="skeleton h-4 w-2/3 rounded mb-4" />
        <div className="skeleton h-6 w-24 rounded" />
      </div>
    </div>
  );
}

function ProductCard({ product, delay, noPrice }: { product: ApiProduct; delay: number; noPrice: string }) {
  const imageUrl = resolveImageUrl(product.featured_image?.url ?? product.image_path);
  const { addItem } = useCart();
  const { t } = useApp();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product, imageUrl);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <article className="card-product reveal is-visible" style={{ transitionDelay: `${delay}ms` }}>
      <div className="relative w-full h-48 bg-gradient-to-br from-botica-green-xs to-botica-beige dark:from-[#1A2820] dark:to-[#231F1A] overflow-hidden">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={product.featured_image?.alt ?? product.name ?? "Producto"}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-botica-green/40">
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M12 2C8.686 2 6 4.686 6 8c0 2.21.9 4.21 2.343 5.657L12 17.314l3.657-3.657C17.1 12.21 18 10.21 18 8c0-3.314-2.686-6-6-6z"/>
              <path d="M12 22v-4.686M9 20h6" strokeLinecap="round"/>
            </svg>
          </div>
        )}
        {product.category && (
          <div className="absolute top-3 left-3">
            <span className="badge-category">{product.category.name}</span>
          </div>
        )}
      </div>

      <div className="p-5">
        <h3 className="font-heading text-base font-semibold text-botica-bark leading-snug mb-2 line-clamp-2 transition-colors duration-200 hover:text-botica-green">
          {product.name ?? "—"}
        </h3>
        {product.description && (
          <p className="font-body text-sm text-botica-stone leading-relaxed mb-4 line-clamp-2">
            {product.description}
          </p>
        )}
        <div className="flex items-center justify-between">
          {product.price ? (
            <p className="font-heading text-lg font-bold text-botica-green">
              {product.price.formatted ?? `$${Number(product.price.amount).toFixed(2)} MXN`}
            </p>
          ) : (
            <p className="font-body text-sm text-botica-stone italic">{noPrice}</p>
          )}
          {product.sku && (
            <span className="flex items-center gap-1 font-body text-xs text-botica-stone/60">
              <Tag size={11} aria-hidden="true" />
              {product.sku}
            </span>
          )}
        </div>

        <button
          onClick={handleAdd}
          className={`w-full mt-3 inline-flex items-center justify-center gap-1.5 font-body text-sm font-medium py-2.5 rounded-xl transition-all duration-200 cursor-pointer select-none ${
            added
              ? "bg-botica-green-xs dark:bg-[#1A2820] text-botica-green"
              : "bg-botica-green text-white hover:bg-[#2f6249] active:scale-[0.98]"
          }`}
          aria-label={`${t.cart.addToCart} ${product.name ?? "producto"}`}
        >
          {added
            ? <Check size={13} aria-hidden="true" />
            : <ShoppingCart size={13} aria-hidden="true" />
          }
          {added ? t.cart.added : t.cart.addToCart}
        </button>
      </div>
    </article>
  );
}

export default function ProductsSection() {
  const { t } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(undefined);
  const { ref, inView } = useInView();

  const { data: categoriesData } = useCategories();
  const { data: productsData, isLoading, isError, error } = useProducts({
    category: selectedCategory,
    per_page: 8,
  });

  const categories = categoriesData ?? [];
  const products   = productsData?.data ?? [];

  return (
    <section id="productos" ref={ref as any} className="py-24 bg-botica-cream">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className={`text-center mb-12 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <div className="inline-flex items-center gap-2 bg-botica-green-xs text-botica-green font-body text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-4">
            <ShoppingBag size={12} aria-hidden="true" />
            {t.products.badge}
          </div>
          <h2 className="section-title mb-4">{t.products.title}</h2>
          <p className="section-subtitle max-w-xl mx-auto">{t.products.subtitle}</p>
        </div>

        {/* Category filter */}
        {categories.length > 0 && (
          <div
            className={`flex flex-wrap gap-2 justify-center mb-10 transition-all duration-700 delay-100 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            role="group"
            aria-label="Filtrar por categoría"
          >
            <button
              className={`font-body text-sm font-medium px-4 py-2 rounded-full border transition-all duration-150 cursor-pointer ${
                !selectedCategory
                  ? "bg-botica-green text-white border-botica-green"
                  : "bg-white dark:bg-[#231F1A] text-botica-stone dark:text-[#9D8E83] border-botica-beige dark:border-[#3A3228] hover:border-botica-green hover:text-botica-green"
              }`}
              onClick={() => setSelectedCategory(undefined)}
            >
              {t.products.badge === "Catalog" ? "All" : "Todos"}
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`font-body text-sm font-medium px-4 py-2 rounded-full border transition-all duration-150 cursor-pointer ${
                  selectedCategory === cat.slug
                    ? "bg-botica-green text-white border-botica-green"
                    : "bg-white dark:bg-[#231F1A] text-botica-stone dark:text-[#9D8E83] border-botica-beige dark:border-[#3A3228] hover:border-botica-green hover:text-botica-green"
                }`}
                onClick={() => setSelectedCategory(cat.slug)}
              >
                {cat.name}
              </button>
            ))}
          </div>
        )}

        {/* Error */}
        {isError && (
          <div className="flex flex-col items-center gap-3 py-16 text-center" role="alert">
            <AlertCircle className="text-red-400" size={40} aria-hidden="true" />
            <p className="font-heading text-lg text-botica-bark">{t.products.errTitle}</p>
            <p className="font-body text-sm text-botica-stone">{(error as any)?.message ?? t.products.errHint}</p>
          </div>
        )}

        {/* Loading */}
        {isLoading && !isError && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)}
          </div>
        )}

        {/* Empty */}
        {!isLoading && !isError && products.length === 0 && (
          <div className="flex flex-col items-center gap-3 py-16 text-center">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-botica-green/30" aria-hidden="true">
              <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/>
            </svg>
            <p className="font-heading text-lg text-botica-bark">{t.products.empty}</p>
            <button className="btn-outline text-sm" onClick={() => setSelectedCategory(undefined)}>
              {t.products.viewAll}
            </button>
          </div>
        )}

        {/* Grid */}
        {!isLoading && !isError && products.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product, i) => (
              <ProductCard key={product.id} product={product} delay={i * 60} noPrice={t.products.noPrice} />
            ))}
          </div>
        )}

        {/* Ver más CTA */}
        <div className={`mt-12 text-center transition-all duration-700 delay-300 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          <Link to="/productos" className="btn-outline inline-flex items-center gap-2">
            {t.products.viewAll}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
