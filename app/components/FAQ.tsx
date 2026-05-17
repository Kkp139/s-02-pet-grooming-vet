"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "Do I need an appointment or can I walk in?",
    a: "We strongly recommend booking ahead as we are typically fully booked 1–3 days in advance. Walk-ins are welcome for urgent cases and we always triage emergency presentations immediately. For routine consultations, book online or call (07) 3123 4567.",
  },
  {
    q: "What animals do you treat?",
    a: "Our main focus is dogs and cats, but we also treat rabbits, guinea pigs, birds, reptiles (snakes, lizards, turtles), and other small exotic animals. Dr Mark Wilson is our exotic animal specialist. Please call ahead for exotics to ensure the right vet is available.",
  },
  {
    q: "Do you offer payment plans or pet insurance support?",
    a: "We accept all major pet insurance providers and can help with direct billing for some insurers. For unexpected large bills, we offer Vetpay and other payment plan options. We believe no pet should miss treatment due to financial constraints — please speak with our reception team.",
  },
  {
    q: "How often should my pet have a health check?",
    a: "We recommend annual health checks for pets under 7 years, and bi-annual checks (every 6 months) for senior pets. Regular checks allow us to catch issues early before they become serious. We offer reminder services to help you stay on top of your pet's preventative care schedule.",
  },
  {
    q: "What vaccinations does my dog/cat need?",
    a: "Dogs typically need C3 (distemper, hepatitis, parvovirus) as a minimum, and C5 (adds kennel cough) if attending dog parks, boarding, or puppy school. Cats need the F3 (cat flu, enteritis) vaccination. Puppies and kittens need a series of vaccinations starting from 6–8 weeks. We will advise the right schedule for your pet.",
  },
  {
    q: "How should I prepare my pet for grooming?",
    a: "For first-time grooms, bring your pet a little hungry (no full meal beforehand). Bring their favourite treat if they are anxious. Let us know of any areas they are sensitive about (ears, paws, belly). For heavily matted coats, please be aware that a mat removal fee may apply — we will discuss this before proceeding.",
  },
  {
    q: "Do you offer desexing and at what age?",
    a: "Yes — desexing is one of our most common procedures. We generally recommend desexing dogs and cats at 5–6 months of age, though timing can vary by breed. Desexing prevents unwanted litters, reduces cancer risks, and can improve behaviour. Book a pre-op consultation to discuss your pet's specific situation.",
  },
  {
    q: "What are your opening hours?",
    a: "We are open Monday–Friday 7:30am–7pm, Saturday 8am–5pm, and Sunday 9am–2pm. For after-hours emergencies, we refer to Brisbane Veterinary Specialist Centre (07) 3803 5999 which operates 24/7. Always call ahead for urgent after-hours situations.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-24 bg-emerald-50">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <span className="inline-block bg-emerald-100 border border-emerald-200 text-emerald-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">FAQs</span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Pet Parent Questions</h2>
          <p className="text-slate-500 text-lg">Everything you need to know about bringing your pet to PawsFirst.</p>
        </motion.div>
        <div className="space-y-3">
          {faqs.map(({ q, a }, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4, ease: "easeOut" as const }}
              className="bg-white border border-emerald-200 rounded-2xl overflow-hidden">
              <button onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                <span className="text-slate-900 font-bold text-sm leading-snug">{q}</span>
                {open === i
                  ? <Minus className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  : <Plus className="w-4 h-4 text-emerald-400 flex-shrink-0" />}
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: "easeOut" as const }}>
                    <p className="px-6 pb-5 text-slate-500 text-sm leading-relaxed">{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
