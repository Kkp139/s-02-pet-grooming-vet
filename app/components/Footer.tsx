import { PawPrint, Phone, Mail, MapPin, AtSign } from "lucide-react";

const links = {
  "Services": ["General Consultations", "Vaccinations", "Surgery & Desexing", "Dental Care", "In-House Pathology", "Preventative Health"],
  "Grooming": ["Bath & Tidy", "Full Groom", "Puppy Introduction", "De-shedding", "Nail Clipping", "Book Grooming"],
  "Clinic": ["Meet Our Vets", "Pet Insurance", "Vetpay Plans", "Senior Wellness", "Puppy Preschool", "Contact Us"],
};

export default function Footer() {
  return (
    <footer className="bg-[#060f06] text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-600/30">
                <PawPrint className="w-5 h-5 text-emerald-100" />
              </div>
              <span className="text-white font-black text-lg" style={{ fontFamily: "var(--font-display)" }}>
                PawsFirst <span className="text-emerald-300">Vet</span>
              </span>
            </a>
            <p className="text-emerald-200/50 text-sm leading-relaxed mb-6 max-w-xs">
              Brisbane&apos;s most trusted veterinary clinic and pet grooming salon. Caring for pets and their people since 2012.
            </p>
            <div className="space-y-3">
              <a href="tel:0731234567" className="flex items-center gap-2.5 text-emerald-200/60 hover:text-emerald-300 transition-colors text-sm">
                <Phone className="w-4 h-4 text-emerald-500 flex-shrink-0" /> (07) 3123 4567
              </a>
              <a href="mailto:hello@pawsfirst.com.au" className="flex items-center gap-2.5 text-emerald-200/60 hover:text-emerald-300 transition-colors text-sm">
                <Mail className="w-4 h-4 text-emerald-500 flex-shrink-0" /> hello@pawsfirst.com.au
              </a>
              <div className="flex items-center gap-2.5 text-emerald-200/60 text-sm">
                <MapPin className="w-4 h-4 text-emerald-500 flex-shrink-0" /> 48 Ann Street, Fortitude Valley QLD 4006
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              {[AtSign, Phone].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-xl bg-white/8 hover:bg-emerald-700/30 border border-white/10 flex items-center justify-center transition-colors">
                  <Icon className="w-4 h-4 text-emerald-400" />
                </a>
              ))}
            </div>
          </div>
          {Object.entries(links).map(([heading, items]) => (
            <div key={heading}>
              <p className="text-white font-black text-sm mb-4 uppercase tracking-wider" style={{ fontFamily: "var(--font-display)" }}>{heading}</p>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}><a href="#" className="text-emerald-200/50 hover:text-emerald-300 text-sm transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/8 pt-8 mb-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {["🏆 Best Vet Clinic QLD 2023", "⭐ 4.9 · 410+ Google Reviews", "✓ AVA Accredited", "🐾 AHPRA Registered Vets", "💳 Pet Insurance Accepted"].map((item) => (
              <span key={item} className="text-xs font-bold text-emerald-300/60 bg-white/5 border border-white/8 px-3 py-1.5 rounded-full">{item}</span>
            ))}
          </div>
        </div>
        <div className="border-t border-white/8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-200/30">
          <p>© {new Date().getFullYear()} PawsFirst Vet &amp; Grooming Pty Ltd. ABN 00 000 000 000. All rights reserved.</p>
          <div className="flex gap-5">
            {["Privacy Policy", "Terms of Service", "Sitemap"].map((l) => (
              <a key={l} href="#" className="hover:text-emerald-300 transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
