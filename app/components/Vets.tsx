"use client";
import { motion } from "framer-motion";
import { Award, GraduationCap } from "lucide-react";

const vets = [
  {
    name: "Dr. Lauren Nguyen",
    role: "Principal Veterinarian & Clinic Director",
    initials: "LN",
    gradient: "from-emerald-400 to-emerald-600",
    bio: "BVSc (Hons) University of Queensland. 16 years of clinical experience with a special interest in internal medicine and oncology. AVA member. Her motto: treat the whole animal, not just the symptom.",
    certs: ["BVSc (Hons) UQ", "AVA Member", "ANZCVS"],
    species: ["Dogs", "Cats", "Rabbits"],
  },
  {
    name: "Dr. Sam Patel",
    role: "Veterinarian — Surgery & Orthopaedics",
    initials: "SP",
    gradient: "from-blue-400 to-blue-600",
    bio: "BVSc Murdoch University. Post-graduate diploma in veterinary surgery. Performs routine desexing through to advanced soft tissue and orthopaedic procedures. Known for exceptional surgical outcomes.",
    certs: ["BVSc Murdoch", "Grad Dip Surgery", "AVA Member"],
    species: ["Dogs", "Cats", "Exotic small animals"],
  },
  {
    name: "Dr. Jessica Chan",
    role: "Veterinarian — Dentistry & Preventative Care",
    initials: "JC",
    gradient: "from-rose-400 to-rose-600",
    bio: "BVSc Charles Sturt University. Passionate about veterinary dentistry and preventative health. Runs our popular puppy preschool program and senior wellness clinics. Gentle approach loved by anxious patients.",
    certs: ["BVSc CSU", "Vet Dentistry Cert", "Fear Free Certified"],
    species: ["Dogs", "Cats", "Birds"],
  },
  {
    name: "Dr. Mark Wilson",
    role: "Veterinarian — Exotics & Small Animals",
    initials: "MW",
    gradient: "from-amber-400 to-orange-500",
    bio: "BVSc University of Melbourne with a Certificate in Exotic Animal Medicine. One of very few vets in Brisbane specialising in rabbits, guinea pigs, birds, reptiles, and other small exotics.",
    certs: ["BVSc Melbourne", "Exotics Certificate", "AVA Member"],
    species: ["Rabbits", "Birds", "Reptiles", "Guinea Pigs"],
  },
];

export default function Vets() {
  return (
    <section id="vets" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-16">
          <span className="inline-block bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Our Vets</span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Meet Your Pet&apos;s Doctors</h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">AHPRA registered, AVA accredited, and genuinely passionate about animal health. Our team brings specialist knowledge to every consultation.</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {vets.map(({ name, role, initials, gradient, bio, certs, species }, i) => (
            <motion.div key={name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" as const }}
              className="bg-slate-50 border border-slate-200 rounded-3xl p-6 flex flex-col gap-4">
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white text-2xl font-black shadow-lg`} style={{ fontFamily: "var(--font-display)" }}>
                {initials}
              </div>
              <div>
                <h3 className="text-slate-900 font-black text-base" style={{ fontFamily: "var(--font-display)" }}>{name}</h3>
                <p className="text-emerald-600 text-xs font-bold mt-0.5">{role}</p>
              </div>
              <p className="text-slate-500 text-xs leading-relaxed flex-1">{bio}</p>
              <div>
                <p className="flex items-center gap-1 text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-2"><Award className="w-3 h-3" /> Credentials</p>
                <div className="flex flex-wrap gap-1">
                  {certs.map((c) => <span key={c} className="text-[10px] font-bold bg-emerald-50 border border-emerald-200 text-emerald-700 px-2 py-0.5 rounded-full">{c}</span>)}
                </div>
              </div>
              <div>
                <p className="flex items-center gap-1 text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-2"><GraduationCap className="w-3 h-3" /> Treats</p>
                <div className="flex flex-wrap gap-1">
                  {species.map((s) => <span key={s} className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{s}</span>)}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
