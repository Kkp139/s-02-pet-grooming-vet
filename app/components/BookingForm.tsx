"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send, PawPrint, Clock } from "lucide-react";

export default function BookingForm() {
  const [sent, setSent] = useState(false);
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSent(true); };
  return (
    <section id="book" className="py-24 bg-[#0a1a0a]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <span className="inline-block bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Book an Appointment</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4" style={{ fontFamily: "var(--font-display)" }}>Your Pet Is Waiting</h2>
          <p className="text-emerald-200/60 text-lg max-w-xl mx-auto">Book a vet consultation or grooming appointment online. We will confirm within 2 hours during business hours.</p>
        </motion.div>
        <div className="grid lg:grid-cols-5 gap-10">
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" as const }} className="lg:col-span-2 flex flex-col gap-6">
            <div>
              <p className="text-emerald-300/60 text-xs font-bold uppercase tracking-widest mb-4">Contact Us</p>
              <div className="space-y-4">
                {[
                  { icon: Phone, label: "Call / Emergency", value: "(07) 3123 4567", href: "tel:0731234567" },
                  { icon: Mail, label: "Email Us", value: "hello@pawsfirst.com.au", href: "mailto:hello@pawsfirst.com.au" },
                  { icon: MapPin, label: "Find Us", value: "48 Ann Street, Fortitude Valley QLD 4006", href: null },
                  { icon: Clock, label: "Opening Hours", value: "Mon–Fri 7:30am–7pm · Sat 8am–5pm · Sun 9am–2pm", href: null },
                ].map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/15 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div>
                      <p className="text-emerald-300/50 text-xs font-bold uppercase tracking-wide">{label}</p>
                      {href
                        ? <a href={href} className="text-white font-medium text-sm hover:text-emerald-300 transition-colors">{value}</a>
                        : <p className="text-white font-medium text-sm">{value}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-5">
              <PawPrint className="w-5 h-5 text-emerald-400 mb-3" />
              <p className="text-white font-bold text-sm mb-1">AVA Accredited Clinic</p>
              <p className="text-emerald-200/50 text-xs leading-relaxed">AHPRA registered vets, pet insurance support, Vetpay available. Your pet&apos;s health is in safe hands.</p>
            </div>
            <div className="bg-white/5 border border-white/8 rounded-2xl p-5">
              <p className="text-emerald-200/50 text-xs font-bold uppercase tracking-widest mb-2">We Accept</p>
              <div className="flex flex-wrap gap-2">
                {["Petplan", "Bupa Pet", "NRMA Pet", "PetSure", "Medibank Pet", "Vetpay"].map((t) => (
                  <span key={t} className="text-[11px] font-bold bg-white/8 border border-white/10 text-emerald-200/70 px-3 py-1 rounded-full">{t}</span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }} className="lg:col-span-3">
            {sent ? (
              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-3xl p-12 text-center h-full flex flex-col items-center justify-center gap-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center">
                  <PawPrint className="w-8 h-8 text-emerald-400" />
                </div>
                <h3 className="text-white font-black text-2xl" style={{ fontFamily: "var(--font-display)" }}>Booking Request Received!</h3>
                <p className="text-emerald-200/60 text-sm max-w-xs">We will confirm your appointment within 2 hours. If urgent, please call (07) 3123 4567 directly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white/5 border border-white/8 rounded-3xl p-7 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-emerald-200/60 text-xs font-bold uppercase tracking-wide mb-1.5">Your Name</label>
                    <input type="text" placeholder="e.g. Sarah Mitchell" required
                      className="w-full bg-white/8 border border-white/12 rounded-xl px-4 py-3 text-white placeholder-white/25 text-sm focus:outline-none focus:border-emerald-500/50 transition-colors" />
                  </div>
                  <div>
                    <label className="block text-emerald-200/60 text-xs font-bold uppercase tracking-wide mb-1.5">Phone Number</label>
                    <input type="tel" placeholder="04XX XXX XXX" required
                      className="w-full bg-white/8 border border-white/12 rounded-xl px-4 py-3 text-white placeholder-white/25 text-sm focus:outline-none focus:border-emerald-500/50 transition-colors" />
                  </div>
                </div>
                <div>
                  <label className="block text-emerald-200/60 text-xs font-bold uppercase tracking-wide mb-1.5">Email Address</label>
                  <input type="email" placeholder="your@email.com" required
                    className="w-full bg-white/8 border border-white/12 rounded-xl px-4 py-3 text-white placeholder-white/25 text-sm focus:outline-none focus:border-emerald-500/50 transition-colors" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-emerald-200/60 text-xs font-bold uppercase tracking-wide mb-1.5">Pet&apos;s Name</label>
                    <input type="text" placeholder="e.g. Biscuit" required
                      className="w-full bg-white/8 border border-white/12 rounded-xl px-4 py-3 text-white placeholder-white/25 text-sm focus:outline-none focus:border-emerald-500/50 transition-colors" />
                  </div>
                  <div>
                    <label className="block text-emerald-200/60 text-xs font-bold uppercase tracking-wide mb-1.5">Species & Breed</label>
                    <input type="text" placeholder="e.g. Dog — Labrador" required
                      className="w-full bg-white/8 border border-white/12 rounded-xl px-4 py-3 text-white placeholder-white/25 text-sm focus:outline-none focus:border-emerald-500/50 transition-colors" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-emerald-200/60 text-xs font-bold uppercase tracking-wide mb-1.5">Appointment Type</label>
                    <select className="w-full bg-white/8 border border-white/12 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-emerald-500/50 transition-colors">
                      <option value="" className="bg-[#0a1a0a]">Select type</option>
                      {["Vet Consultation", "Vaccination", "Desexing / Surgery", "Dental Check", "Grooming — Bath & Tidy", "Grooming — Full Groom", "Puppy First Visit", "Senior Wellness Check"].map((o) => (
                        <option key={o} value={o} className="bg-[#0a1a0a]">{o}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-emerald-200/60 text-xs font-bold uppercase tracking-wide mb-1.5">Preferred Date</label>
                    <input type="date"
                      className="w-full bg-white/8 border border-white/12 rounded-xl px-4 py-3 text-white/70 text-sm focus:outline-none focus:border-emerald-500/50 transition-colors" />
                  </div>
                </div>
                <div>
                  <label className="block text-emerald-200/60 text-xs font-bold uppercase tracking-wide mb-1.5">Reason for Visit / Additional Notes</label>
                  <textarea rows={3} placeholder="Briefly describe your pet's concern or any relevant history..."
                    className="w-full bg-white/8 border border-white/12 rounded-xl px-4 py-3 text-white placeholder-white/25 text-sm focus:outline-none focus:border-emerald-500/50 transition-colors resize-none" />
                </div>
                <button type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white py-4 rounded-xl font-bold text-sm transition-all shadow-xl shadow-emerald-600/25 hover:-translate-y-0.5">
                  <Send className="w-4 h-4" /> Request Appointment
                </button>
                <p className="text-center text-emerald-200/30 text-xs">We respond within 2 hours · For emergencies call (07) 3123 4567</p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
