"use client";
import { motion } from "framer-motion";
import { Scissors, Clock, CheckCircle } from "lucide-react";

const packages = [
  {
    name: "Bath & Tidy",
    pets: "Dogs & Cats",
    duration: "1–1.5 hrs",
    price: "From $65",
    includes: ["Shampoo & blow dry", "Brush out & tidy trim", "Nail clip", "Ear clean", "Spritz & bandana"],
    color: "bg-purple-50 border-purple-200",
    badge: "bg-purple-100 text-purple-700",
  },
  {
    name: "Full Groom",
    pets: "Dogs",
    duration: "2–3 hrs",
    price: "From $95",
    includes: ["Full breed-standard clip/cut", "Shampoo & condition", "Blow dry & brush out", "Nail clip & file", "Ear clean & plucking", "Teeth brushing", "Bandana & bow"],
    color: "bg-emerald-50 border-emerald-200",
    badge: "bg-emerald-100 text-emerald-700",
    popular: true,
  },
  {
    name: "Puppy Introduction",
    pets: "Puppies under 6 months",
    duration: "45 min",
    price: "From $45",
    includes: ["Gentle first groom experience", "Bath & dry", "Nail introduction", "Ear check", "Positive reinforcement", "Parent consultation"],
    color: "bg-amber-50 border-amber-200",
    badge: "bg-amber-100 text-amber-700",
  },
];

const extras = [
  "Flea treatment add-on — $15",
  "De-shedding treatment — $20–40",
  "Teeth brushing add-on — $15",
  "Blueberry facial — $12",
  "Pawdicure (nail + file + balm) — $20",
  "Medicated shampoo — $20",
];

export default function Grooming() {
  return (
    <section id="grooming" className="py-24 bg-purple-50">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-16">
          <span className="inline-block bg-purple-100 border border-purple-200 text-purple-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            <Scissors className="w-3 h-3 inline mr-1" />Grooming Packages
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Look Good, Feel Great</h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">Our professional groomers specialise in all breeds and coat types. Every grooming session happens on-site, supervised by our vet team.</p>
        </motion.div>
        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {packages.map(({ name, pets, duration, price, includes, color, badge, popular }, i) => (
            <motion.div key={name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" as const }}
              className={`relative border-2 rounded-3xl p-7 ${color} ${popular ? "shadow-xl shadow-purple-200/60 scale-[1.02]" : ""}`}>
              {popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-emerald-600 text-white text-xs font-black px-4 py-1.5 rounded-full shadow-lg">Most Popular</span>
                </div>
              )}
              <div className="mb-5">
                <h3 className="text-slate-900 font-black text-xl mb-1" style={{ fontFamily: "var(--font-display)" }}>{name}</h3>
                <div className="flex gap-2 flex-wrap">
                  <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${badge}`}>{pets}</span>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white text-slate-600 border border-slate-200 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {duration}
                  </span>
                </div>
              </div>
              <p className="text-3xl font-black text-slate-900 mb-5" style={{ fontFamily: "var(--font-display)" }}>{price}</p>
              <div className="space-y-2 mb-6">
                {includes.map((item) => (
                  <div key={item} className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <p className="text-slate-600 text-sm">{item}</p>
                  </div>
                ))}
              </div>
              <a href="#book" className="block w-full text-center py-3 rounded-xl font-bold text-sm bg-white border border-emerald-200 text-emerald-700 hover:bg-emerald-50 transition-all">
                Book Grooming
              </a>
            </motion.div>
          ))}
        </div>
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" as const }}
          className="bg-white border border-purple-200 rounded-2xl p-6 max-w-3xl mx-auto">
          <p className="text-slate-700 font-bold text-sm mb-4">Popular Add-ons</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {extras.map((e) => (
              <div key={e} className="flex items-center gap-2 text-slate-500 text-xs">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-400 flex-shrink-0" />
                {e}
              </div>
            ))}
          </div>
          <p className="text-slate-400 text-xs mt-4">Prices vary by breed and coat condition. A size/coat surcharge applies for large or matted coats. We will always advise before proceeding.</p>
        </motion.div>
      </div>
    </section>
  );
}
