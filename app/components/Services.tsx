"use client";
import { motion } from "framer-motion";
import { Stethoscope, Syringe, Scissors, Bone, HeartPulse, Microscope, Shield, Zap } from "lucide-react";

const services = [
  {
    icon: Stethoscope,
    name: "General Consultations",
    desc: "Comprehensive health checks, diagnosis, and treatment for dogs, cats, rabbits, and small animals. Same-day and next-day appointments usually available.",
    color: "bg-emerald-50 border-emerald-200",
    iconColor: "text-emerald-600",
  },
  {
    icon: Syringe,
    name: "Vaccinations",
    desc: "Full vaccination programs for dogs (C3/C5) and cats (F3). Puppy and kitten packages with a free first consultation included.",
    color: "bg-blue-50 border-blue-200",
    iconColor: "text-blue-600",
  },
  {
    icon: Scissors,
    name: "Professional Grooming",
    desc: "Full grooming, breed-specific cuts, bath & dry, nail clipping, and ear cleaning. Booking required — experienced groomers for all breeds.",
    color: "bg-purple-50 border-purple-200",
    iconColor: "text-purple-600",
  },
  {
    icon: HeartPulse,
    name: "Dental Care",
    desc: "Dental checks, professional scaling, extractions, and home dental care advice. Poor dental health is the #1 preventable health issue in pets.",
    color: "bg-rose-50 border-rose-200",
    iconColor: "text-rose-500",
  },
  {
    icon: Microscope,
    name: "In-House Pathology",
    desc: "On-site blood tests, urinalysis, and rapid diagnostics. Most results available within the hour — faster diagnosis, faster treatment.",
    color: "bg-amber-50 border-amber-200",
    iconColor: "text-amber-600",
  },
  {
    icon: Bone,
    name: "Surgery & Desexing",
    desc: "Routine desexing, soft tissue surgery, and orthopaedic procedures. Full pre-operative assessments and post-op follow-up care included.",
    color: "bg-teal-50 border-teal-200",
    iconColor: "text-teal-600",
  },
  {
    icon: Shield,
    name: "Preventative Health",
    desc: "Microchipping, flea/tick/worm prevention, heartworm testing, and annual wellness plans tailored to your pet's age, breed, and lifestyle.",
    color: "bg-green-50 border-green-200",
    iconColor: "text-green-600",
  },
  {
    icon: Zap,
    name: "Emergency & Urgent Care",
    desc: "Extended hours Monday–Saturday. Call ahead for urgent cases. We triage all urgent presentations immediately and have emergency contacts after-hours.",
    color: "bg-red-50 border-red-200",
    iconColor: "text-red-500",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-16">
          <span className="inline-block bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Our Services</span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Complete Pet Care, One Clinic</h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">From your puppy&apos;s first vaccination to senior wellness plans — we provide comprehensive veterinary and grooming services under one roof.</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map(({ icon: Icon, name, desc, color, iconColor }, i) => (
            <motion.div key={name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5, ease: "easeOut" as const }}
              className={`border-2 rounded-2xl p-5 ${color}`}>
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center mb-4 shadow-sm">
                <Icon className={`w-5 h-5 ${iconColor}`} />
              </div>
              <h3 className="text-slate-900 font-black text-sm mb-2" style={{ fontFamily: "var(--font-display)" }}>{name}</h3>
              <p className="text-slate-500 text-xs leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
