"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { Star, MapPin, Award, ArrowRight, Heart, Shield, Clock, Phone } from "lucide-react";

function Counter({ to, suffix = "", prefix = "" }: { to: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    const duration = 1800;
    const start = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * to));
      if (progress === 1) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, to]);
  return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>;
}

const stats = [
  { to: 12, suffix: "+", prefix: "", label: "Years Serving Brisbane" },
  { to: 8500, suffix: "+", prefix: "", label: "Happy Patients" },
  { to: 5, suffix: "", prefix: "", label: "Qualified Vets" },
  { to: 98, suffix: "%", prefix: "", label: "Would Recommend" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-[#0a1a0a] overflow-hidden pt-16">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_#10b98130_0%,_transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_#05562525_0%,_transparent_60%)]" />
      <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle, rgba(16,185,129,0.05) 1px, transparent 1px)", backgroundSize: "36px 36px" }} />
      <div className="absolute top-28 right-16 w-96 h-96 bg-emerald-900/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-green-900/15 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-20 grid lg:grid-cols-2 gap-14 items-center w-full">
        <motion.div initial={{ opacity: 0, x: -32 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease: "easeOut" as const }}>
          <div className="inline-flex items-center gap-2 bg-emerald-500/12 border border-emerald-500/25 text-emerald-300 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
            <Award className="w-3.5 h-3.5" /> Brisbane&apos;s Most Trusted Vet Clinic &amp; Grooming Salon
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-none mb-6" style={{ fontFamily: "var(--font-display)" }}>
            Your Pet Deserves
            <span className="block bg-gradient-to-r from-emerald-400 to-green-300 bg-clip-text text-transparent">The Best.</span>
          </h1>
          <p className="text-emerald-100/60 text-lg leading-relaxed mb-8 max-w-lg">
            Expert veterinary care and professional grooming under one roof. From annual health checks to emergency care — we treat every pet like our own.
          </p>
          <div className="flex flex-wrap gap-3 mb-10">
            <a href="#book" className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3.5 rounded-xl font-bold transition-all shadow-xl shadow-emerald-600/30 hover:-translate-y-0.5">
              Book an Appointment <ArrowRight className="w-5 h-5" />
            </a>
            <a href="tel:0731234567" className="flex items-center gap-2 bg-white/8 hover:bg-white/12 border border-white/15 text-white px-6 py-3.5 rounded-xl font-bold transition-all">
              <Phone className="w-4 h-4" /> Emergency Line
            </a>
          </div>
          <div className="flex flex-wrap gap-5">
            {[
              { icon: Heart, text: "Vet & grooming in one" },
              { icon: Shield, text: "AVA accredited clinic" },
              { icon: Clock, text: "Same-day appointments" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-emerald-200/60 text-sm">
                <Icon className="w-4 h-4 text-emerald-400 flex-shrink-0" /> {text}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 32 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" as const }}
          className="hidden lg:flex flex-col gap-5">
          <div className="bg-white/5 border border-white/8 rounded-3xl p-6">
            <p className="text-emerald-200/50 text-xs font-bold uppercase tracking-widest mb-5">Clinic at a Glance</p>
            <div className="grid grid-cols-2 gap-4">
              {stats.map(({ to, suffix, prefix, label }) => (
                <div key={label} className="bg-white/5 rounded-2xl p-4 border border-white/6">
                  <p className="text-3xl font-black text-white mb-1" style={{ fontFamily: "var(--font-display)" }}>
                    <Counter to={to} suffix={suffix} prefix={prefix} />
                  </p>
                  <p className="text-emerald-200/50 text-xs font-medium">{label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/5 border border-white/8 rounded-2xl p-5">
              <MapPin className="w-5 h-5 text-emerald-400 mb-2" />
              <p className="text-white font-bold text-sm">Fortitude Valley, Brisbane</p>
              <p className="text-emerald-200/50 text-xs mt-0.5">Free parking · Open 7 days</p>
            </div>
            <div className="bg-white/5 border border-white/8 rounded-2xl p-5">
              <Award className="w-5 h-5 text-emerald-400 mb-2" />
              <p className="text-white font-bold text-sm">AVA Accredited</p>
              <p className="text-emerald-200/50 text-xs mt-0.5">Best Vet Clinic QLD 2023</p>
            </div>
          </div>
          <div className="bg-white/5 border border-white/8 rounded-2xl p-5 flex items-center gap-4">
            <div className="flex -space-x-2">
              {["L","S","J","M"].map((c, i) => (
                <div key={i} className="w-9 h-9 rounded-full border-2 border-[#0a1a0a] bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white text-xs font-black" style={{ fontFamily: "var(--font-display)" }}>{c}</div>
              ))}
            </div>
            <div>
              <div className="flex gap-0.5 mb-0.5">{[...Array(5)].map((_,i) => <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />)}</div>
              <p className="text-white font-bold text-sm">4.9 · 410+ Google reviews</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 56" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0,48 C240,72 480,16 720,40 C960,64 1200,8 1440,32 L1440,56 L0,56 Z" fill="#ffffff" />
        </svg>
      </div>
    </section>
  );
}
