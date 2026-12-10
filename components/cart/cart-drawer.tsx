"use client";

import Image from "next/image";
import { X, ShieldCheck, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "./cart-context";

export function CartDrawer() {
  const { items, total, isOpen, setOpen, removeItem, clear } = useCart();

  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden={!isOpen}
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      {/* Panel */}
      <aside
        aria-hidden={!isOpen}
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#0d1526] shadow-2xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
            <ShoppingBag className="h-5 w-5 text-orange-500" />
            Your Cart
            <span className="rounded-full bg-orange-500/15 px-2 py-0.5 text-xs font-bold text-orange-400">
              {items.length}
            </span>
          </h2>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close cart"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-neutral-400 transition-colors hover:bg-white/5 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <ShoppingBag className="h-12 w-12 text-neutral-700" />
            <p className="font-medium text-neutral-300">Your cart is empty</p>
            <p className="text-sm text-neutral-500">
              Browse the design catalogue and add a manufacturing package.
            </p>
            <button
              onClick={() => setOpen(false)}
              className="mt-2 rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-400"
            >
              Explore Designs
            </button>
          </div>
        ) : (
          <>
            <ul className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
              {items.map((item) => (
                <li
                  key={item.slug}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3"
                >
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-white">
                      {item.name}
                    </p>
                    <p className="text-sm text-neutral-400">
                      ${item.price.toFixed(2)}
                    </p>
                  </div>
                  <button
                    onClick={() => removeItem(item.slug)}
                    aria-label={`Remove ${item.name}`}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-red-500/10 hover:text-red-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
            <div className="border-t border-white/10 px-5 py-4">
              <div className="mb-1 flex items-center justify-between text-sm text-neutral-400">
                <span>Estimated total</span>
                <span className="text-lg font-bold text-white">
                  ${total.toFixed(2)}
                </span>
              </div>
              <p className="mb-3 flex items-center gap-1.5 text-xs text-neutral-500">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                Digital delivery — files unlock in your account after payment.
              </p>
              <button
                onClick={() => {
                  clear();
                  setOpen(false);
                }}
                className="w-full rounded-xl bg-orange-500 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-orange-400"
              >
                Checkout
              </button>
              <p className="mt-2 text-center text-[11px] text-neutral-500">
                Demo checkout — payment integration is configured in a later
                stage.
              </p>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
