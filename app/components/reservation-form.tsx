"use client";

import { useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import { CheckCircle2, Clock3, MapPin, Phone, Sparkles } from "lucide-react";
import { siteConfig } from "../lib/site-config";

type ReservationFormData = {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  seating: string;
  occasion: string;
  requests: string;
};

const initialState: ReservationFormData = {
  name: "",
  phone: "",
  email: "",
  date: "",
  time: "",
  guests: "2",
  seating: "Indoor",
  occasion: "Dinner Date",
  requests: "",
};

export default function ReservationForm() {
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof ReservationFormData, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const summary = useMemo(() => {
    const selectedDate = formData.date ? new Date(formData.date).toLocaleDateString("en", { month: "short", day: "numeric", year: "numeric" }) : "Your preferred date";
    return `${selectedDate} • ${formData.time || "Preferred time"} • ${formData.guests} guest${Number(formData.guests) > 1 ? "s" : ""}`;
  }, [formData.date, formData.guests, formData.time]);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setSubmitted(false);
  };

  const validate = () => {
    const nextErrors: Partial<Record<keyof ReservationFormData, string>> = {};

    if (!formData.name.trim()) nextErrors.name = "Please enter your name.";
    if (!formData.phone.trim()) nextErrors.phone = "Please provide a phone number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) nextErrors.email = "Please enter a valid email.";
    if (!formData.date) nextErrors.date = "Please pick a date.";
    if (!formData.time) nextErrors.time = "Please choose a time.";
    if (!formData.guests || Number(formData.guests) < 1) nextErrors.guests = "Guests must be at least 1.";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    setSubmitted(true);
    setFormData(initialState);
  };

  return (
    <div className="grid gap-8 rounded-[2rem] border border-[#d4a93f]/20 bg-[#0c0907] p-8 lg:grid-cols-[0.9fr_1.1fr] lg:p-12">
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-[#d4a93f]">Reservations</p>
        <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl" style={{ fontFamily: "var(--font-display)" }}>
          Reserve a table for your next unforgettable evening.
        </h2>
        <p className="mt-4 text-lg text-[#c8b893]">
          Our concierge team will confirm availability and prepare a bespoke experience tailored to your occasion.
        </p>
        <div className="mt-8 space-y-4 text-[#c8b893]">
          <div className="flex items-center gap-3"><MapPin size={18} className="text-[#d4a93f]" /><span>{siteConfig.contact.address}</span></div>
          <div className="flex items-center gap-3"><Phone size={18} className="text-[#d4a93f]" /><span>{siteConfig.contact.phone}</span></div>
          <div className="flex items-center gap-3"><Clock3 size={18} className="text-[#d4a93f]" /><span>{siteConfig.contact.openingHours}</span></div>
        </div>
        <div className="mt-6 rounded-[1.25rem] border border-[#d4a93f]/20 bg-black/40 p-4 text-sm text-[#f7df9a]">
          <div className="flex items-center gap-2"><Sparkles size={16} /> This flow is structured for future integration with WhatsApp, email, CRM, and admin tools.</div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 rounded-[1.5rem] border border-[#d4a93f]/20 bg-black/40 p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <input name="name" value={formData.name} onChange={handleChange} className="w-full rounded-xl border border-[#d4a93f]/20 bg-[#11100e] px-4 py-3 text-white outline-none" placeholder="Full name" />
            {errors.name ? <p className="mt-2 text-sm text-[#f2c55b]">{errors.name}</p> : null}
          </div>
          <div>
            <input name="phone" value={formData.phone} onChange={handleChange} className="w-full rounded-xl border border-[#d4a93f]/20 bg-[#11100e] px-4 py-3 text-white outline-none" placeholder="Phone number" />
            {errors.phone ? <p className="mt-2 text-sm text-[#f2c55b]">{errors.phone}</p> : null}
          </div>
          <div>
            <input name="email" type="email" value={formData.email} onChange={handleChange} className="w-full rounded-xl border border-[#d4a93f]/20 bg-[#11100e] px-4 py-3 text-white outline-none" placeholder="Email address" />
            {errors.email ? <p className="mt-2 text-sm text-[#f2c55b]">{errors.email}</p> : null}
          </div>
          <div>
            <input name="guests" type="number" min="1" value={formData.guests} onChange={handleChange} className="w-full rounded-xl border border-[#d4a93f]/20 bg-[#11100e] px-4 py-3 text-white outline-none" placeholder="Guests" />
            {errors.guests ? <p className="mt-2 text-sm text-[#f2c55b]">{errors.guests}</p> : null}
          </div>
          <div>
            <input name="date" type="date" min={new Date().toISOString().split("T")[0]} value={formData.date} onChange={handleChange} className="w-full rounded-xl border border-[#d4a93f]/20 bg-[#11100e] px-4 py-3 text-white outline-none" />
            {errors.date ? <p className="mt-2 text-sm text-[#f2c55b]">{errors.date}</p> : null}
          </div>
          <div>
            <input name="time" type="time" value={formData.time} onChange={handleChange} className="w-full rounded-xl border border-[#d4a93f]/20 bg-[#11100e] px-4 py-3 text-white outline-none" />
            {errors.time ? <p className="mt-2 text-sm text-[#f2c55b]">{errors.time}</p> : null}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <select name="seating" value={formData.seating} onChange={handleChange} className="w-full rounded-xl border border-[#d4a93f]/20 bg-[#11100e] px-4 py-3 text-white outline-none">
            <option>Indoor</option>
            <option>Outdoor</option>
            <option>Private Room</option>
          </select>
          <select name="occasion" value={formData.occasion} onChange={handleChange} className="w-full rounded-xl border border-[#d4a93f]/20 bg-[#11100e] px-4 py-3 text-white outline-none">
            <option>Dinner Date</option>
            <option>Anniversary</option>
            <option>Birthday</option>
            <option>Corporate</option>
            <option>Celebration</option>
          </select>
        </div>

        <textarea name="requests" value={formData.requests} onChange={handleChange} className="min-h-28 w-full rounded-xl border border-[#d4a93f]/20 bg-[#11100e] px-4 py-3 text-white outline-none" placeholder="Special requests or notes" />

        <div className="rounded-[1rem] border border-[#d4a93f]/20 bg-[#11100e] px-4 py-3 text-sm text-[#c8b893]">
          {summary}
        </div>

        {submitted ? (
          <div className="flex items-center gap-2 rounded-xl border border-[#d4a93f]/30 bg-[#d4a93f]/10 px-4 py-3 text-sm text-[#f7df9a]">
            <CheckCircle2 size={16} /> Reservation request received. Our concierge team will contact you shortly.
          </div>
        ) : null}

        <button className="w-full rounded-full bg-[#d4a93f] px-6 py-3 font-semibold text-black transition duration-300 hover:-translate-y-1 hover:bg-[#f2c55b]">
          Reserve Table
        </button>
      </form>
    </div>
  );
}
