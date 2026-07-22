"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import {
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { categories, menuItems, type MenuItem } from "./menu-data";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState(categories[0].id);
  const [activeItem, setActiveItem] = useState<MenuItem | null>(null);
  const [cartItems, setCartItems] = useState<(MenuItem & { quantity: number })[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  const visibleItems = useMemo(
    () => menuItems.filter((item) => item.category === activeCategory),
    [activeCategory],
  );

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems],
  );
  const serviceFee = subtotal * 0.18;
  const tax = subtotal * 0.08;
  const grandTotal = subtotal + serviceFee + tax;

  const addToCart = (item: MenuItem) => {
    setCartItems((prev) => {
      const existing = prev.find((entry) => entry.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry,
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setToast(`Added ${item.title}`);
    window.setTimeout(() => setToast(null), 1800);
  };

  const toggleFavorite = (itemId: string) => {
    setFavoriteIds((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId],
    );
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev.flatMap((item) => {
        if (item.id !== id) return [item];
        const nextQty = item.quantity + delta;
        return nextQty > 0 ? [{ ...item, quantity: nextQty }] : [];
      }),
    );
  };

  const removeItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const activeCategoryData = categories.find((category) => category.id === activeCategory);

  return (
    <section className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-12">
      <div className="relative overflow-hidden rounded-[2.5rem] border border-[#d4a93f]/20 bg-[radial-gradient(circle_at_top,_rgba(212,169,63,0.18),_transparent_40%),linear-gradient(135deg,#0f0b08,#080707)] p-6 shadow-[0_0_90px_rgba(212,169,63,0.12)] sm:p-8 lg:p-10">
        <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(212,169,63,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(212,169,63,0.12)_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="relative">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.35em] text-[#d4a93f]">Luxury Menu</p>
              <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
                Signature cuisine, curated for the most discerning guests.
              </h2>
              <p className="mt-4 text-lg leading-8 text-[#c8b893]">
                Discover a world of refined dining, each dish prepared with exceptional technique and unforgettable luxury.
              </p>
            </div>
            <div className="rounded-full border border-[#d4a93f]/30 bg-white/5 px-4 py-2 text-sm text-[#f7df9a] backdrop-blur-sm">
              <span className="mr-2">✦</span> Michelin standard service
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {categories.map((category) => {
              const Icon = category.icon;
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition duration-300 ${isActive ? "border-[#d4a93f] bg-[#d4a93f]/15 text-[#f7dfa0] shadow-[0_0_30px_rgba(212,169,63,0.2)]" : "border-[#d4a93f]/20 bg-black/30 text-[#e6d5aa] hover:border-[#d4a93f]/50"}`}
                >
                  <Icon size={16} />
                  {category.name}
                </button>
              );
            })}
          </div>

          <div className="mt-6 rounded-[1.3rem] border border-[#d4a93f]/20 bg-black/30 px-4 py-3 text-sm text-[#e8d9b6] backdrop-blur-sm">
            <span className="mr-2 text-[#d4a93f]">✧</span>
            {activeCategoryData?.name} • {visibleItems.length} signature dishes available tonight
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="mt-8 grid gap-6 lg:grid-cols-2 xl:grid-cols-3"
            >
              {visibleItems.map((item, index) => {
                const isFavorite = favoriteIds.includes(item.id);
                return (
                  <motion.article
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: index * 0.04 }}
                    whileHover={{ y: -8, scale: 1.01, boxShadow: "0 24px 80px rgba(212,169,63,0.18)" }}
                    onClick={() => setActiveItem(item)}
                    className="group relative cursor-pointer overflow-hidden rounded-[1.75rem] border border-[#d4a93f]/20 bg-[linear-gradient(145deg,#15120d,#0d0b08)] p-4 shadow-[0_0_60px_rgba(212,169,63,0.08)]"
                  >
                    <div className="relative overflow-hidden rounded-[1.3rem]">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                        className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                      <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                        {item.badges.map((badge) => (
                          <span key={badge} className="rounded-full border border-[#d4a93f]/40 bg-black/50 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-[#f7df9a] backdrop-blur-sm">
                            {badge}
                          </span>
                        ))}
                      </div>
                      <button
                        onClick={(event) => {
                          event.stopPropagation();
                          toggleFavorite(item.id);
                        }}
                        className="absolute right-4 top-4 rounded-full border border-white/15 bg-black/40 p-2 text-[#f7df9a] backdrop-blur-sm transition hover:bg-[#d4a93f]/15"
                      >
                        <Heart size={16} fill={isFavorite ? "currentColor" : "none"} />
                      </button>
                    </div>

                    <div className="mt-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                          <p className="mt-2 text-sm leading-7 text-[#c8b893]">{item.description}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-semibold text-[#d4a93f]">{currency.format(item.price)}</p>
                          {item.oldPrice ? <p className="text-sm text-[#9c8b63] line-through">{currency.format(item.oldPrice)}</p> : null}
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2 text-xs uppercase tracking-[0.25em] text-[#d4a93f]">
                        <span className="rounded-full border border-[#d4a93f]/20 bg-white/5 px-3 py-1">{item.calories}</span>
                        <span className="rounded-full border border-[#d4a93f]/20 bg-white/5 px-3 py-1">{item.prepTime}</span>
                      </div>

                      <div className="mt-5 flex items-center justify-between text-sm text-[#e8d9b6]">
                        <div className="flex items-center gap-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} size={14} fill="currentColor" className="text-[#d4a93f]" />
                          ))}
                          <span className="ml-2">{item.rating.toFixed(1)}</span>
                        </div>
                        <span className="text-[#c8b893]">{item.reviews} reviews</span>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-[#d4a93f]/20 pt-4">
                        <div className="flex flex-wrap gap-2">
                          {item.vegetarian ? (
                            <span className="rounded-full border border-[#d4a93f]/20 px-3 py-1 text-[11px] uppercase tracking-[0.25em] text-[#f7df9a]">Vegetarian</span>
                          ) : null}
                          {item.spicy ? (
                            <span className="rounded-full border border-[#d4a93f]/20 px-3 py-1 text-[11px] uppercase tracking-[0.25em] text-[#f7df9a]">Spicy</span>
                          ) : null}
                        </div>
                        <motion.button
                          whileTap={{ scale: 0.95 }}
                          onClick={(event) => {
                            event.stopPropagation();
                            addToCart(item);
                          }}
                          className="rounded-full border border-[#d4a93f]/30 bg-[#d4a93f]/10 p-2 text-[#f7df9a] transition hover:bg-[#d4a93f]/20"
                        >
                          <Plus size={16} />
                        </motion.button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {activeItem ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 px-4 py-6 backdrop-blur-2xl"
            onClick={() => setActiveItem(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 24 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 24 }}
              transition={{ duration: 0.35 }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-6xl overflow-hidden rounded-[2rem] border border-[#d4a93f]/20 bg-[linear-gradient(135deg,#140f09,#060606)] shadow-[0_0_80px_rgba(212,169,63,0.2)]"
            >
              <button
                onClick={() => setActiveItem(null)}
                className="absolute right-4 top-4 z-10 rounded-full border border-[#d4a93f]/30 bg-black/50 p-2 text-[#f7df9a] backdrop-blur-sm"
              >
                <X size={18} />
              </button>
              <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
                <div className="relative overflow-hidden">
                  <motion.img
                    initial={{ scale: 1.05 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5 }}
                    src={activeItem.image}
                    alt={activeItem.title}
                    className="h-full min-h-[320px] w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6">
                    <div className="flex flex-wrap gap-2">
                      {activeItem.badges.map((badge) => (
                        <span key={badge} className="rounded-full border border-[#d4a93f]/40 bg-black/50 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-[#f7df9a]">
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="max-h-[80vh] overflow-y-auto p-6 sm:p-8 lg:p-10">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm uppercase tracking-[0.35em] text-[#d4a93f]">Chef’s Signature</p>
                      <h3 className="mt-2 text-3xl font-semibold text-white">{activeItem.title}</h3>
                    </div>
                    <button
                      onClick={(event) => {
                        event.stopPropagation();
                        toggleFavorite(activeItem.id);
                      }}
                      className="rounded-full border border-[#d4a93f]/30 p-2 text-[#f7df9a]"
                    >
                      <Heart size={18} fill={favoriteIds.includes(activeItem.id) ? "currentColor" : "none"} />
                    </button>
                  </div>

                  <p className="mt-4 text-lg leading-8 text-[#c8b893]">{activeItem.description}</p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <div className="rounded-full border border-[#d4a93f]/20 bg-white/5 px-4 py-2 text-sm text-[#f7df9a]">{activeItem.calories}</div>
                    <div className="rounded-full border border-[#d4a93f]/20 bg-white/5 px-4 py-2 text-sm text-[#f7df9a]">{activeItem.prepTime}</div>
                    <div className="rounded-full border border-[#d4a93f]/20 bg-white/5 px-4 py-2 text-sm text-[#f7df9a]">{activeItem.nutrition}</div>
                  </div>

                  <div className="mt-7 grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-sm uppercase tracking-[0.25em] text-[#d4a93f]">Ingredients</p>
                      <ul className="mt-3 space-y-2 text-sm text-[#e8d9b6]">
                        {activeItem.ingredients.map((ingredient) => (
                          <li key={ingredient} className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#d4a93f]" /> {ingredient}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-sm uppercase tracking-[0.25em] text-[#d4a93f]">Allergens</p>
                      <ul className="mt-3 space-y-2 text-sm text-[#e8d9b6]">
                        {activeItem.allergens.map((allergen) => (
                          <li key={allergen} className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#d4a93f]" /> {allergen}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-7 grid gap-4 lg:grid-cols-2">
                    <div className="rounded-[1.25rem] border border-[#d4a93f]/20 bg-black/40 p-4">
                      <p className="text-sm uppercase tracking-[0.25em] text-[#d4a93f]">Chef Recommendation</p>
                      <p className="mt-3 text-[#e8d9b6]">{activeItem.chefNote}</p>
                    </div>
                    <div className="rounded-[1.25rem] border border-[#d4a93f]/20 bg-black/40 p-4">
                      <p className="text-sm uppercase tracking-[0.25em] text-[#d4a93f]">Suggested Pairing</p>
                      <p className="mt-3 text-[#e8d9b6]">{activeItem.pairing}</p>
                    </div>
                  </div>

                  <div className="mt-7 rounded-[1.25rem] border border-[#d4a93f]/20 bg-black/40 p-4">
                    <p className="text-sm uppercase tracking-[0.25em] text-[#d4a93f]">Guest Review</p>
                    <p className="mt-3 text-[#e8d9b6]">“{activeItem.review}”</p>
                  </div>

                  <div className="mt-7 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm uppercase tracking-[0.25em] text-[#d4a93f]">From</p>
                      <p className="mt-2 text-3xl font-semibold text-[#f2c55b]">{currency.format(activeItem.price)}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => addToCart(activeItem)}
                        className="rounded-full bg-[#d4a93f] px-5 py-3 font-semibold text-black transition hover:bg-[#f2c55b]"
                      >
                        Add to Order
                      </button>
                      <button className="rounded-full border border-[#d4a93f]/30 px-5 py-3 font-semibold text-[#f7df9a] transition hover:bg-[#d4a93f]/10">
                        Reserve Table
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {toast ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-24 right-6 z-[70] rounded-full border border-[#d4a93f]/30 bg-[#0d0a08]/90 px-4 py-3 text-sm text-[#f7df9a] shadow-[0_0_30px_rgba(212,169,63,0.2)]"
          >
            <span className="mr-2">✓</span> Added to your order
          </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="fixed bottom-6 right-6 z-[50] w-[min(92vw,390px)] rounded-[1.75rem] border border-[#d4a93f]/20 bg-[linear-gradient(145deg,#15120d,#0d0b08)] p-4 shadow-[0_0_60px_rgba(212,169,63,0.2)]"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-full border border-[#d4a93f]/30 bg-[#d4a93f]/10 p-2 text-[#f7df9a]">
              <ShoppingBag size={16} />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[#d4a93f]">Your Order</p>
              <p className="text-sm text-[#f7df9a]">{cartItems.length} item(s)</p>
            </div>
          </div>
          <div className="rounded-full border border-[#d4a93f]/20 px-3 py-1 text-sm text-[#f2c55b]">{currency.format(grandTotal)}</div>
        </div>

        {cartItems.length > 0 ? (
          <div className="mt-4 space-y-3">
            {cartItems.map((item) => (
              <div key={item.id} className="rounded-[1rem] border border-[#d4a93f]/20 bg-black/40 p-3">
                <div className="flex items-center gap-3">
                  <img src={item.image} alt={item.title} className="h-14 w-14 rounded-[0.8rem] object-cover" />
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-white">{item.title}</p>
                    <p className="mt-1 text-xs text-[#c8b893]">{currency.format(item.price)} each</p>
                  </div>
                  <button onClick={() => removeItem(item.id)} className="rounded-full border border-[#d4a93f]/20 p-2 text-[#f7df9a]">
                    <Trash2 size={14} />
                  </button>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button onClick={() => updateQuantity(item.id, -1)} className="rounded-full border border-[#d4a93f]/20 p-2 text-[#f7df9a]">−</button>
                    <span className="w-5 text-center text-sm text-white">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)} className="rounded-full border border-[#d4a93f]/20 p-2 text-[#f7df9a]">+</button>
                  </div>
                  <span className="text-sm font-semibold text-[#f2c55b]">{currency.format(item.price * item.quantity)}</span>
                </div>
              </div>
            ))}

            <div className="rounded-[1rem] border border-[#d4a93f]/20 bg-black/35 p-3 text-sm text-[#e8d9b6]">
              <div className="flex items-center justify-between"><span>Subtotal</span><span>{currency.format(subtotal)}</span></div>
              <div className="mt-2 flex items-center justify-between"><span>Service fee</span><span>{currency.format(serviceFee)}</span></div>
              <div className="mt-2 flex items-center justify-between"><span>Tax</span><span>{currency.format(tax)}</span></div>
              <div className="mt-3 flex items-center justify-between border-t border-[#d4a93f]/20 pt-3 text-base font-semibold text-[#f2c55b]">
                <span>Grand total</span>
                <span>{currency.format(grandTotal)}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-[1rem] border border-[#d4a93f]/20 bg-[#d4a93f]/10 px-3 py-2 text-sm text-[#f7df9a]">
              <Sparkles size={15} /> Estimated delivery 25–35 min
            </div>
            <button className="w-full rounded-full bg-[#d4a93f] px-4 py-3 font-semibold text-black transition hover:bg-[#f2c55b]">
              Checkout
            </button>
          </div>
        ) : (
          <p className="mt-4 text-sm text-[#c8b893]">Build your luxury order experience with your preferred signature dishes.</p>
        )}
      </motion.div>
    </section>
  );
}
