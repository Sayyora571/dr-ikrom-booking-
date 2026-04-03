"use client";

import Link from "next/link";
import { Stethoscope, Phone, Mail, MapPin } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

export function Footer() {
  const { tr } = useLang();
  const f = tr.footer;
  const nav = tr.nav;

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-sky-600 rounded-lg flex items-center justify-center">
                <Stethoscope className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm font-bold text-white leading-tight">Dr. Allaberdiyev Ikrom</p>
                <p className="text-xs text-sky-400 leading-tight">{nav.specialty}</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">{f.tagline}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">{f.quickLinks}</h3>
            <ul className="space-y-2.5">
              {[
                { href: "#services", label: nav.services },
                { href: "#about", label: nav.about },
                { href: "#testimonials", label: nav.testimonials },
                { href: "#contact", label: nav.contact },
              ].map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-sm text-slate-400 hover:text-sky-400 transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/book" className="text-sm text-sky-400 hover:text-sky-300 font-medium transition-colors">
                  {nav.book} →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">{f.contact}</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                <span className="text-sm text-slate-400">{f.phone}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                <span className="text-sm text-slate-400">{f.email}</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                <span className="text-sm text-slate-400">{f.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Dr. Allaberdiyev Ikrom. {f.rights}
          </p>
          <p className="text-xs text-slate-500">{f.specialty}</p>
        </div>
      </div>
    </footer>
  );
}
