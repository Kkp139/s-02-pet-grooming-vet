"use client";
import { motion } from "framer-motion";
import { Star, PawPrint } from "lucide-react";

const testimonials = [
  {
    name: "Sarah & Biscuit",
    tag: "Labrador · 4 years",
    quote: "Dr Lauren has been Biscuit's vet since he was a puppy. She knows him better than we do! Genuinely caring, always thorough, and never rushes the consultation. The grooming team does an amazing job with his coat too.",
    rating: 5,
    initials: "SB",
  },
  {
    name: "James M.",
    tag: "Bengal Cat · Emergency patient",
    quote: "My cat swallowed something and I panicked. Called PawsFirst at 7:30am, got an appointment within the hour. Dr Sam was calm, efficient, and reassuring. They sorted Ziggy out without surgery. I can not thank them enough.",
    rating: 5,
    initials: "JM",
  },
  {
    name: "The Patel Family",
    tag: "2 x Cavaliers · Weekly grooming",
    quote: "We bring Coco and Mochi in every 6 weeks for grooming. The girls are always excited to go in — which tells you everything! Beautifully groomed every time, and the staff know them by name. Best in Brisbane.",
    rating: 5,
    initials: "PF",
  },
  {
    name: "Rachel T.",
    tag: "Guinea Pig · Exotic patient",
    quote: "Finding a vet who actually knows guinea pigs is nearly impossible. Dr Mark is incredible — Butterscotch had a complex dental issue and he handled it perfectly. I drive 40 minutes to come here and I would do it again.",
    rating: 5,
    initials: "RT",
  },
  {
    name: "Tom & Lucy",
    tag: "Senior Dog · Wellness program",
    quote: "Our 12-year-old Kelpie Charlie is on the senior wellness plan. The team monitors his arthritis and kidney function carefully and the quality of his life at this age is remarkable. Dr Lauren genuinely cares about him.",
    rating: 5,
    initials: "TL",
  },
  {
    name: "Anna K.",
    tag: "Rescue Cat · New patient",
    quote: "Just moved to Brisbane and was dreading finding a new vet. PawsFirst made it so easy. They transferred Miso's history seamlessly, Dr Jess did a thorough check-up and had brilliant advice for his anxiety. So impressed.",
    rating: 5,
    initials: "AK",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-16">
          <span className="inline-block bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Pet Parent Reviews</span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Loved by Pets &amp; Their People</h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">4.9 stars from 410+ Google reviews. Because your pet&apos;s health and happiness is what we are here for.</p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map(({ name, tag, quote, rating, initials }, i) => (
            <motion.div key={name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" as const }}
              className="bg-emerald-50 border border-emerald-100 rounded-3xl p-6 flex flex-col gap-4">
              <div className="flex gap-0.5">
                {[...Array(rating)].map((_, j) => <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
              </div>
              <p className="text-slate-700 text-sm leading-relaxed flex-1">&ldquo;{quote}&rdquo;</p>
              <div className="flex items-center gap-3 pt-2 border-t border-emerald-200">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white text-xs font-black flex-shrink-0" style={{ fontFamily: "var(--font-display)" }}>
                  {initials}
                </div>
                <div>
                  <p className="text-slate-900 font-bold text-sm">{name}</p>
                  <p className="text-slate-400 text-xs">{tag}</p>
                </div>
                <PawPrint className="w-4 h-4 text-emerald-300 ml-auto flex-shrink-0" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
