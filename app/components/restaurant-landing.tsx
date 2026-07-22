"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Crown,
  Flame,
  Globe2,
  Send,
  Sparkles,
  Star,
  UtensilsCrossed,
  Wine,
} from "lucide-react";
import { siteConfig } from "../lib/site-config";
import MenuSection from "./menu-section";
import ReservationForm from "./reservation-form";
import SectionHeading from "./section-heading";

const featuredMenu = [
  {
    title: "Truffle Tenderloin",
    description: "A velvet cut of beef finished with black truffle jus and smoked shallot glaze.",
    price: "$42",
  },
  {
    title: "Golden Lobster Risotto",
    description: "Creamy arborio elevated with saffron, shellfish butter, and parmesan foam.",
    price: "$38",
  },
  {
    title: "Caviar Sunset Tart",
    description: "Buttery pastry layered with smoked salmon, crème fraîche, and caviar pearls.",
    price: "$24",
  },
];

const galleryItems = [
  {
    title: "Private Dining",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Chef's Tasting",
    image:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Signature Bar",
    image:
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Candlelit Service",
    image:
      "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80",
  },
];

const testimonials = [
  {
    quote:
      "Every detail felt cinematic—from the candlelit tables to the impeccable service.",
    name: "Elena R.",
  },
  {
    quote:
      "The most refined dining experience in the city. The flavors were unforgettable.",
    name: "Marcus L.",
  },
  {
    quote:
      "A perfect celebration spot. The chef’s tasting menu was pure artistry.",
    name: "Sophia T.",
  },
];

const highlights = [
  { icon: Crown, title: "Michelin-standard service" },
  { icon: Wine, title: "Sommelier-led pairings" },
  { icon: Flame, title: "Seasonal fire-kissed cuisine" },
];

const stats = [
  { value: "18", label: "Private suites" },
  { value: "96%", label: "Guest return rate" },
  { value: "14", label: "Years of craft" },
  { value: "3x", label: "Award-winning menus" },
];

export default function RestaurantLandingPage() {
  return (
    <main className="overflow-x-hidden bg-[#040404] text-[#f7efe1]">
      <header className="relative min-h-screen overflow-hidden">
        <motion.div
          initial={{ scale: 1.04, opacity: 0.9 }}
          animate={{ scale: [1.04, 1.02, 1.04], opacity: [0.9, 1, 0.9] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1800&q=80')",
            backgroundAttachment: "fixed",
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(212,169,63,0.28),_transparent_40%),linear-gradient(90deg,rgba(0,0,0,0.95),rgba(0,0,0,0.7))]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.15),transparent_40%,rgba(0,0,0,0.5))]" />

        <nav className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 sm:px-8 lg:px-12">
          <a href="#home" className="flex items-center gap-2 text-lg font-semibold tracking-[0.35em] text-[#f8e5b0]">
            <Sparkles size={18} /> VELORA
          </a>
          <div className="hidden items-center gap-6 rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm uppercase tracking-[0.25em] text-[#f4e8cc] backdrop-blur-xl md:flex">
            <a href="#about" className="transition hover:text-[#d4a93f]">About</a>
            <a href="#menu" className="transition hover:text-[#d4a93f]">Menu</a>
            <a href="#gallery" className="transition hover:text-[#d4a93f]">Gallery</a>
            <a href="#reserve" className="transition hover:text-[#d4a93f]">Reserve</a>
          </div>
          <a href="#reserve" className="rounded-full border border-[#d4a93f]/60 bg-[#d4a93f]/15 px-4 py-2 text-sm font-semibold text-[#f8e5b0] backdrop-blur-sm transition hover:bg-[#d4a93f]/25">
            Book Now
          </a>
        </nav>

        <section id="home" className="relative z-10 mx-auto flex min-h-[calc(100vh-96px)] max-w-7xl items-center px-6 pb-20 pt-10 sm:px-8 lg:px-12">
          <div className="grid w-full gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="max-w-3xl"
            >
              <p className="mb-4 text-sm uppercase tracking-[0.45em] text-[#d4a93f]">
                Michelin-star dining • private room • live jazz
              </p>
              <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-7xl" style={{ fontFamily: "var(--font-display)" }}>
                A legend in every course.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#e9dcc5] sm:text-xl">
                Discover a candlelit sanctuary where culinary artistry, rare ingredients, and timeless service meet in perfect harmony.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a href="#reserve" className="inline-flex items-center justify-center rounded-full bg-[#d4a93f] px-6 py-3 font-semibold text-black transition duration-300 hover:-translate-y-1 hover:bg-[#f2c55b]">
                  Reserve Your Table <ArrowRight className="ml-2" size={18} />
                </a>
                <a href="#menu" className="inline-flex items-center justify-center rounded-full border border-[#d4a93f]/60 px-6 py-3 font-semibold text-[#f7df9a] transition duration-300 hover:-translate-y-1 hover:bg-[#d4a93f]/10">
                  Explore the Menu
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="rounded-[2rem] border border-white/15 bg-black/30 p-6 backdrop-blur-xl"
            >
              <div className="flex items-center gap-2 text-sm uppercase tracking-[0.3em] text-[#d4a93f]">
                <Crown size={16} /> Signature Experience
              </div>
              <div className="mt-6 space-y-4">
                {highlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-center gap-3 rounded-2xl border border-[#d4a93f]/20 bg-white/5 px-4 py-3">
                      <Icon size={18} className="text-[#d4a93f]" />
                      <span className="text-[#f2e7ca]">{item.title}</span>
                    </div>
                  );
                })}
              </div>
              <div className="mt-6 rounded-2xl border border-[#d4a93f]/20 bg-gradient-to-br from-[#1a140e] to-[#0e0b08] p-5">
                <p className="text-sm uppercase tracking-[0.3em] text-[#d4a93f]">Tonight’s tasting</p>
                <p className="mt-2 text-2xl font-semibold text-white">Winter truffle & champagne pairing</p>
              </div>
            </motion.div>
          </div>
        </section>
      </header>

      <section className="mx-auto max-w-7xl px-6 -mt-14 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="grid gap-4 rounded-[2rem] border border-[#d4a93f]/20 bg-black/60 p-6 backdrop-blur-xl md:grid-cols-4 lg:p-8"
        >
          {stats.map((item) => (
            <div key={item.label} className="rounded-[1.25rem] border border-[#d4a93f]/20 bg-white/5 px-4 py-5 text-center">
              <p className="text-3xl font-semibold text-[#f2c55b]">{item.value}</p>
              <p className="mt-2 text-sm uppercase tracking-[0.25em] text-[#c8b893]">{item.label}</p>
            </div>
          ))}
        </motion.div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-12">
        <div className="grid gap-8 rounded-[2rem] border border-[#d4a93f]/20 bg-[linear-gradient(135deg,rgba(15,13,11,1),rgba(7,7,7,1))] p-8 shadow-[0_0_80px_rgba(212,169,63,0.12)] lg:grid-cols-[1.05fr_0.95fr] lg:p-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
          >
            <SectionHeading
              eyebrow="Our Story"
              title="An intimate world of indulgence, shaped by legacy and artistry."
              description="Since 2012, Velora has become synonymous with extraordinary hospitality, sourcing the finest ingredients and turning each evening into a private celebration."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                ["24/7", "Concierge care"],
                ["12", "Signature dishes"],
                ["4.9/5", "Guest rating"],
              ].map(([value, label]) => (
                <motion.div
                  key={label}
                  whileHover={{ y: -4, scale: 1.01 }}
                  className="rounded-2xl border border-[#d4a93f]/20 bg-black/50 p-4 text-center"
                >
                  <p className="text-2xl font-semibold text-[#f2c55b]">{value}</p>
                  <p className="mt-2 text-sm text-[#c8b893]">{label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="rounded-[1.5rem] border border-[#d4a93f]/20 bg-gradient-to-br from-[#1c140d] to-[#0b0908] p-8"
          >
            <div className="flex items-center gap-3 text-[#d4a93f]">
              <UtensilsCrossed size={20} />
              <p className="text-sm uppercase tracking-[0.3em]">Signature Experience</p>
            </div>
            <p className="mt-6 text-2xl leading-relaxed text-white">
              Each course is designed to feel personal and unforgettable, balancing bold flavor with quiet luxury.
            </p>
            <div className="mt-8 grid gap-3 text-[#e5d7b1]">
              <div className="rounded-2xl border border-[#d4a93f]/20 bg-white/5 px-4 py-3">Seasonal tasting menus with chef-led storytelling</div>
              <div className="rounded-2xl border border-[#d4a93f]/20 bg-white/5 px-4 py-3">Cellar selections curated by our resident sommelier</div>
            </div>
          </motion.div>
        </div>
      </section>

      <MenuSection />

      <section id="gallery" className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Gallery"
          title="Every corner of Velora is crafted for spectacle."
          description="From champagne lounges to candlelit dining rooms, the experience unfolds in layers of light and texture."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group relative overflow-hidden rounded-[1.75rem] border border-[#d4a93f]/20 bg-[#0b0908]"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="h-80 w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-[#d4a93f]">Velora</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="chef" className="mx-auto max-w-7xl px-6 py-4 sm:px-8 lg:px-12 lg:py-8">
        <div className="grid gap-8 rounded-[2rem] border border-[#d4a93f]/20 bg-[#0d0a08] p-8 lg:grid-cols-[0.9fr_1.1fr] lg:p-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="overflow-hidden rounded-[1.5rem]"
          >
            <img
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80"
              alt="Chef preparing a plated dish"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <SectionHeading
              eyebrow="Meet The Chef"
              title="Chef Adriano Bellini, elevating elegance one course at a time."
              description="A Michelin-awarded culinary visionary, Chef Adriano unites Mediterranean warmth, French precision, and modern theatricality."
            />
            <p className="mt-6 text-lg text-[#c8b893]">
              His philosophy centers on seasonal produce, slow-simmered sauces, and a presentation that feels as memorable as the flavor itself.
            </p>
            <div className="mt-8 rounded-2xl border border-[#d4a93f]/20 bg-black/40 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-[#d4a93f]">Chef’s Philosophy</p>
              <p className="mt-3 text-xl text-white">
                “Luxury should feel intimate, generous, and unforgettable from the first sip to the last bite.”
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Testimonials"
          title="Guests return for the atmosphere, service, and the flavor."
          description="From intimate dates to milestone celebrations, Velora leaves a lasting impression that lingers beyond the evening."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.blockquote
              key={item.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="rounded-[1.5rem] border border-[#d4a93f]/20 bg-[linear-gradient(145deg,#15120d,#0d0b08)] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#f2c55b]/40"
            >
              <div className="flex gap-1 text-[#d4a93f]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="mt-4 text-lg text-[#efe3c7]">“{item.quote}”</p>
              <footer className="mt-6 text-sm uppercase tracking-[0.3em] text-[#d4a93f]">{item.name}</footer>
            </motion.blockquote>
          ))}
        </div>
      </section>

      <section id="reserve" className="mx-auto max-w-7xl px-6 py-4 sm:px-8 lg:px-12 lg:py-8">
        <ReservationForm />
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 pb-24 pt-8 sm:px-8 lg:px-12">
        <div className="grid gap-8 rounded-[2rem] border border-[#d4a93f]/20 bg-[linear-gradient(90deg,rgba(17,16,14,1),rgba(26,21,15,1))] p-8 lg:grid-cols-[0.95fr_1.05fr] lg:p-12">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="overflow-hidden rounded-[1.5rem] border border-[#d4a93f]/20 bg-[radial-gradient(circle_at_top,_rgba(212,169,63,0.2),_transparent_45%),rgba(8,8,8,0.95)] p-6"
          >
            <div className="flex items-center justify-between text-sm uppercase tracking-[0.3em] text-[#d4a93f]">
              <span>Map Preview</span>
              <span>Downtown</span>
            </div>
            <div className="mt-10 rounded-[1.25rem] border border-white/10 bg-black/35 p-6 text-left backdrop-blur-sm">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-[#d4a93f]">
                <span>Google Maps</span>
                <span>Preview</span>
              </div>
              <div className="mt-5 rounded-[1rem] border border-[#d4a93f]/20 bg-[radial-gradient(circle_at_top,_rgba(212,169,63,0.2),_transparent_45%),rgba(255,255,255,0.03)] p-4">
                <div className="grid h-36 grid-cols-3 gap-2 rounded-[0.8rem] border border-white/10 bg-black/20 p-2">
                  <div className="col-span-2 rounded-[0.7rem] border border-white/10 bg-[#101010]" />
                  <div className="rounded-[0.7rem] border border-white/10 bg-[#0b0b0b]" />
                  <div className="col-span-3 rounded-[0.7rem] border border-white/10 bg-[#161616]" />
                </div>
                <div className="mt-4 rounded-full bg-[#d4a93f]/10 px-4 py-3 text-sm text-[#f7df9a]">
                  18 Gold Avenue, Downtown District
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="text-left"
          >
            <p className="text-sm uppercase tracking-[0.35em] text-[#d4a93f]">Contact</p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl" style={{ fontFamily: "var(--font-display)" }}>
              Let us create your next unforgettable evening.
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-[#c8b893]">
              Reach out for private dining, special events, or a reservation for two.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a href={`mailto:${siteConfig.contact.email}`} className="inline-flex items-center justify-center rounded-full border border-[#d4a93f]/40 px-6 py-3 font-semibold text-[#f7df9a] transition duration-300 hover:-translate-y-1 hover:bg-[#d4a93f]/10">
                {siteConfig.contact.email}
              </a>
              <a href="#reserve" className="inline-flex items-center justify-center rounded-full bg-[#d4a93f] px-6 py-3 font-semibold text-black transition duration-300 hover:-translate-y-1 hover:bg-[#f2c55b]">
                Reserve a Table
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-[#d4a93f]/20 bg-black/90 px-6 py-10 text-sm text-[#c8b893] sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-lg font-semibold uppercase tracking-[0.35em] text-[#f7df9a]">Velora</p>
            <p className="mt-3 max-w-md leading-7">
              A private world of bespoke dining, seasonal cuisine, and candlelit indulgence.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[#d4a93f]">Visit</p>
              <p className="mt-3">{siteConfig.contact.address}</p>
              <p className="mt-3">{siteConfig.contact.phone}</p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[#d4a93f]">Follow</p>
              <div className="mt-3 flex gap-3">
                {[Globe2, Send, BadgeCheck].map((Icon, index) => (
                  <a
                    key={index}
                    href="#"
                    className="rounded-full border border-[#d4a93f]/30 p-2 text-[#f7df9a] transition duration-300 hover:-translate-y-1 hover:bg-[#d4a93f]/10"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <p className="mt-8 text-center tracking-[0.2em]">© 2026 Velora. Crafted for the art of dining.</p>
      </footer>
    </main>
  );
}
