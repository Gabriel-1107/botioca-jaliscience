import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, AlertCircle, Tag, ChevronLeft, Search, ShoppingCart, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useProducts } from "@/hooks/useProducts";
import { useCategories } from "@/hooks/useCategories";
import { resolveImageUrl } from "@/api/http";
import { useApp } from "@/context/AppContext";
import { useCart } from "@/context/CartContext";
import type { ApiProduct } from "@/api/types/product";

function Skeleton() {
  return (
    <div className="bg-white dark:bg-[#231F1A] rounded-2xl overflow-hidden shadow-card">
      <div className="skeleton w-full h-52" />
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

function ProductCard({ product, index, noPrice }: { product: ApiProduct; index: number; noPrice: string }) {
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
    <article
      className="card-product reveal is-visible"
      style={{ transitionDelay: `${(index % 12) * 55}ms` }}
    >
      <div className="relative w-full h-52 bg-gradient-to-br from-botica-green-xs to-botica-beige dark:from-[#1A2820] dark:to-[#231F1A] overflow-hidden">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={product.featured_image?.alt ?? product.name ?? "Producto"}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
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
        <h3 className="font-heading text-base font-semibold text-botica-bark leading-snug mb-2 line-clamp-2 hover:text-botica-green transition-colors">
          {product.name ?? "—"}
        </h3>
        {product.description && (
          <p className="font-body text-sm text-botica-stone leading-relaxed mb-4 line-clamp-3">
            {product.description}
          </p>
        )}
        <div className="flex items-center justify-between mt-auto">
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

export default function ProductsPage() {
  const { t } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(undefined);
  const [page, setPage] = useState(1);

  const { data: categoriesData } = useCategories();
  const { data, isLoading, isError, error } = useProducts({
    category: selectedCategory,
    page,
    per_page: 12,
  });

  const categories = categoriesData ?? [];
  const products   = data?.data ?? [];
  const meta       = data?.meta;

  useEffect(() => { setPage(1); }, [selectedCategory]);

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

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 bg-botica-green-xs text-botica-green font-body text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-4">
                <ShoppingBag size={12} aria-hidden="true" />
                {t.productsPage.badge}
              </div>
              <h1 className="section-title">{t.productsPage.title}</h1>
              <p className="section-subtitle mt-2 max-w-xl">{t.productsPage.subtitle}</p>
            </div>
            {meta && (
              <p className="font-body text-sm text-botica-stone">
                {meta.total} {t.productsPage.total}
              </p>
            )}
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Category tabs */}
        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-10" role="group" aria-label="Filtrar por categoría">
            <button
              className={`font-body text-sm font-medium px-4 py-2 rounded-full border transition-all duration-150 cursor-pointer ${
                !selectedCategory
                  ? "bg-botica-green text-white border-botica-green"
                  : "bg-white dark:bg-[#231F1A] text-botica-stone dark:text-[#9D8E83] border-botica-beige dark:border-[#3A3228] hover:border-botica-green hover:text-botica-green"
              }`}
              onClick={() => setSelectedCategory(undefined)}
            >
              {t.productsPage.all}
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
          <div className="flex flex-col items-center gap-3 py-20 text-center" role="alert">
            <AlertCircle className="text-red-400" size={48} aria-hidden="true" />
            <p className="font-heading text-xl text-botica-bark">{t.productsPage.errTitle}</p>
            <p className="font-body text-sm text-botica-stone">{(error as any)?.message ?? t.productsPage.errHint}</p>
            <a href="tel:+523343575563" className="btn-primary mt-2">{t.productsPage.errCall}</a>
          </div>
        )}

        {/* Loading */}
        {isLoading && !isError && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 12 }).map((_, i) => <Skeleton key={i} />)}
          </div>
        )}

        {/* Empty */}
        {!isLoading && !isError && products.length === 0 && (
          <div className="flex flex-col items-center gap-3 py-20 text-center">
            <Search className="text-botica-green/30" size={52} aria-hidden="true" />
            <p className="font-heading text-xl text-botica-bark">{t.productsPage.emptyTitle}</p>
            <p className="font-body text-sm text-botica-stone">{t.productsPage.emptyHint}</p>
            <button className="btn-outline mt-2" onClick={() => setSelectedCategory(undefined)}>
              {t.productsPage.emptyReset}
            </button>
          </div>
        )}

        {/* Products grid */}
        {!isLoading && !isError && products.length > 0 && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} noPrice={t.productsPage.noPrice} />
              ))}
            </div>

            {/* Pagination */}
            {meta && meta.last_page > 1 && (
              <div className="flex justify-center items-center gap-3 mt-12">
                <button
                  className="btn-outline text-sm py-2 px-4 disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  aria-label="Página anterior"
                >
                  {t.productsPage.prev}
                </button>
                <span className="font-body text-sm text-botica-stone">
                  {t.productsPage.page} {page} {t.productsPage.of} {meta.last_page}
                </span>
                <button
                  className="btn-primary text-sm py-2 px-4 disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none"
                  onClick={() => setPage((p) => Math.min(meta.last_page, p + 1))}
                  disabled={page === meta.last_page}
                  aria-label="Página siguiente"
                >
                  {t.productsPage.next}
                </button>
              </div>
            )}
          </>
        )}

        {/* WhatsApp CTA */}
        <div className="mt-16 bg-botica-green-xs rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="w-12 h-12 rounded-2xl bg-botica-green flex items-center justify-center shrink-0">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="white" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.121.556 4.111 1.523 5.84L0 24l6.302-1.499A11.942 11.942 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.809 9.809 0 01-5.005-1.373l-.358-.214-3.724.886.924-3.635-.234-.374A9.783 9.783 0 012.182 12C2.182 6.58 6.58 2.182 12 2.182S21.818 6.58 21.818 12 17.42 21.818 12 21.818z"/>
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="font-heading text-lg font-semibold text-botica-bark mb-1">{t.productsPage.ctaTitle}</h3>
            <p className="font-body text-sm text-botica-stone">{t.productsPage.ctaDesc}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href="https://wa.me/523343575563" target="_blank" rel="noopener noreferrer" className="btn-primary text-sm">
              {t.productsPage.wa}
            </a>
            <a href="tel:+523343575563" className="btn-outline text-sm">
              {t.productsPage.call}
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
