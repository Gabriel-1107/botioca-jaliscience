import { useEffect } from "react";
import { Link } from "react-router-dom";
import { X, Minus, Plus, Trash2, ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useApp } from "@/context/AppContext";

function buildWhatsAppMessage(
  items: ReturnType<typeof useCart>["items"],
  subtotal: number,
  lang: "es" | "en"
): string {
  const header =
    lang === "es"
      ? "¡Hola Botica Jaliscience! Me gustaría hacer el siguiente pedido:\n\n"
      : "Hello Botica Jaliscience! I'd like to place the following order:\n\n";

  const lines = items.map((item) => {
    const price = item.priceFormatted ?? (lang === "es" ? "Consultar precio" : "Inquire for price");
    return `• ${item.quantity}x ${item.name} — ${price}`;
  });

  const hasKnownPrices = items.some((i) => i.price !== null);
  const subtotalLine = hasKnownPrices
    ? `\n${lang === "es" ? "Subtotal estimado" : "Estimated subtotal"}: $${subtotal.toFixed(2)} MXN`
    : "";

  const footer =
    lang === "es"
      ? "\n\n¿Pueden confirmar disponibilidad y costo de envío? ¡Gracias!"
      : "\n\nCan you confirm availability and shipping cost? Thank you!";

  return encodeURIComponent(header + lines.join("\n") + subtotalLine + footer);
}

export default function CartDrawer() {
  const { items, itemCount, subtotal, isOpen, removeItem, updateQty, clearCart, closeCart } = useCart();
  const { t, lang } = useApp();

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) closeCart();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [isOpen, closeCart]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const hasPriceless = items.some((i) => i.price === null);
  const waMessage   = buildWhatsAppMessage(items, subtotal, lang);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t.cart.title}
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white dark:bg-[#1A1612] shadow-xl z-[61]
                    flex flex-col transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-botica-beige dark:border-[#3A3228] shrink-0">
          <div className="flex items-center gap-3">
            <ShoppingCart size={20} className="text-botica-green" aria-hidden="true" />
            <h2 className="font-heading text-lg font-semibold text-botica-bark dark:text-[#F0EBE0]">
              {t.cart.title}
            </h2>
            {itemCount > 0 && (
              <span className="font-body text-xs font-semibold bg-botica-green-xs dark:bg-[#1A2820] text-botica-green px-2 py-0.5 rounded-full">
                {itemCount} {itemCount === 1 ? t.cart.itemCount : t.cart.itemCountPlural}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                onClick={clearCart}
                className="font-body text-xs text-botica-stone dark:text-[#9D8E83] hover:text-red-500 dark:hover:text-red-400 transition-colors cursor-pointer px-2 py-1"
                aria-label={t.cart.clear}
              >
                {t.cart.clear}
              </button>
            )}
            <button
              onClick={closeCart}
              className="p-2 rounded-lg text-botica-stone dark:text-[#9D8E83] hover:bg-botica-beige dark:hover:bg-[#231F1A] transition-colors cursor-pointer"
              aria-label="Cerrar carrito"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            /* Empty state */
            <div className="flex flex-col items-center justify-center h-full px-8 text-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-botica-green-xs dark:bg-[#1A2820] flex items-center justify-center">
                <ShoppingCart size={28} className="text-botica-green/60" aria-hidden="true" />
              </div>
              <div>
                <p className="font-heading text-lg font-semibold text-botica-bark dark:text-[#F0EBE0] mb-1">
                  {t.cart.empty}
                </p>
                <p className="font-body text-sm text-botica-stone dark:text-[#9D8E83]">
                  {t.cart.emptyHint}
                </p>
              </div>
              <Link
                to="/productos"
                onClick={closeCart}
                className="btn-outline text-sm mt-2"
              >
                {t.cart.browse}
              </Link>
            </div>
          ) : (
            /* Item list */
            <ul className="divide-y divide-botica-beige dark:divide-[#3A3228]" role="list">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4 px-6 py-4">
                  {/* Image */}
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-botica-green-xs dark:bg-[#1A2820] shrink-0 flex items-center justify-center">
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-botica-green/40" aria-hidden="true">
                        <path d="M12 2C8.686 2 6 4.686 6 8c0 2.21.9 4.21 2.343 5.657L12 17.314l3.657-3.657C17.1 12.21 18 10.21 18 8c0-3.314-2.686-6-6-6z"/>
                        <path d="M12 22v-4.686M9 20h6" strokeLinecap="round"/>
                      </svg>
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <p className="font-heading text-sm font-semibold text-botica-bark dark:text-[#F0EBE0] leading-snug line-clamp-2 mb-1">
                      {item.name}
                    </p>
                    {item.sku && (
                      <p className="font-body text-[11px] text-botica-stone dark:text-[#9D8E83] mb-2">
                        SKU: {item.sku}
                      </p>
                    )}

                    <div className="flex items-center justify-between gap-3">
                      {/* Price */}
                      <p className="font-heading text-sm font-bold text-botica-green">
                        {item.priceFormatted
                          ? `$${(item.price! * item.quantity).toFixed(2)} MXN`
                          : <span className="font-body text-xs font-normal text-botica-stone dark:text-[#9D8E83] italic">{t.cart.noPrice}</span>
                        }
                      </p>

                      {/* Qty controls */}
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => updateQty(item.id, item.quantity - 1)}
                          className="w-7 h-7 rounded-lg bg-botica-beige dark:bg-[#2C2720] text-botica-bark dark:text-[#F0EBE0] flex items-center justify-center hover:bg-botica-green hover:text-white transition-colors cursor-pointer"
                          aria-label="Reducir cantidad"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="font-body text-sm font-semibold text-botica-bark dark:text-[#F0EBE0] w-7 text-center select-none">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQty(item.id, item.quantity + 1)}
                          className="w-7 h-7 rounded-lg bg-botica-beige dark:bg-[#2C2720] text-botica-bark dark:text-[#F0EBE0] flex items-center justify-center hover:bg-botica-green hover:text-white transition-colors cursor-pointer"
                          aria-label="Aumentar cantidad"
                        >
                          <Plus size={12} />
                        </button>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="w-7 h-7 rounded-lg text-botica-stone dark:text-[#9D8E83] hover:bg-red-50 dark:hover:bg-red-950/30 hover:text-red-500 flex items-center justify-center transition-colors cursor-pointer ml-1"
                          aria-label={`Eliminar ${item.name}`}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer — only when there are items */}
        {items.length > 0 && (
          <div className="shrink-0 border-t border-botica-beige dark:border-[#3A3228] bg-botica-cream dark:bg-[#231F1A] px-6 py-5">
            {/* Subtotal row */}
            <div className="flex justify-between items-center mb-2">
              <span className="font-body text-sm text-botica-stone dark:text-[#9D8E83]">
                {t.cart.subtotal}
              </span>
              <span className="font-heading text-sm font-semibold text-botica-bark dark:text-[#F0EBE0]">
                {subtotal > 0 ? `$${subtotal.toFixed(2)} MXN` : "—"}
              </span>
            </div>

            {/* Shipping row */}
            <div className="flex justify-between items-center mb-1">
              <span className="font-body text-sm text-botica-stone dark:text-[#9D8E83]">
                {t.cart.shipping}
              </span>
              <span className="font-body text-xs text-botica-stone dark:text-[#9D8E83] italic">
                {t.cart.shippingNote}
              </span>
            </div>

            {/* Priceless warning */}
            {hasPriceless && (
              <p className="font-body text-[11px] text-botica-gold dark:text-botica-gold mt-1 mb-3">
                * {t.cart.pricelessNote}
              </p>
            )}

            {/* Divider */}
            <div className="border-t border-botica-beige dark:border-[#3A3228] my-3" />

            {/* Total */}
            <div className="flex justify-between items-center mb-4">
              <span className="font-heading text-base font-semibold text-botica-bark dark:text-[#F0EBE0]">
                {t.cart.total}
              </span>
              <span className="font-heading text-lg font-bold text-botica-green">
                {subtotal > 0 ? `$${subtotal.toFixed(2)} MXN` : "—"}
              </span>
            </div>

            {/* Checkout CTA */}
            <a
              href={`https://wa.me/523343575563?text=${waMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full justify-center text-sm"
              onClick={closeCart}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.121.556 4.111 1.523 5.84L0 24l6.302-1.499A11.942 11.942 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.809 9.809 0 01-5.005-1.373l-.358-.214-3.724.886.924-3.635-.234-.374A9.783 9.783 0 012.182 12C2.182 6.58 6.58 2.182 12 2.182S21.818 6.58 21.818 12 17.42 21.818 12 21.818z"/>
              </svg>
              {t.cart.checkout}
            </a>
          </div>
        )}
      </div>
    </>
  );
}
