"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

export function About() {
  const { tr } = useLang();
  const a = tr.about;

  return (
    <section id="about" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image / visual side */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-sky-50 to-slate-100 aspect-[4/5] flex items-end">
              <div className="absolute inset-0 bg-gradient-to-br from-sky-100 via-white to-slate-100" />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="w-32 h-32 rounded-full bg-sky-100 border-4 border-sky-200 flex items-center justify-center mb-4">
                  <span className="text-6xl">👨‍⚕️</span>
                </div>
                <div className="text-center px-8">
                  <p className="text-xl font-bold text-slate-800">Dr. Allaberdiyev Ikrom</p>
                  <p className="text-sm text-sky-600 font-medium mt-1">MD, FACS</p>
                  <p className="text-sm text-slate-500 mt-1">{tr.nav.specialty}</p>
                </div>
              </div>

              <div className="relative z-10 w-full p-6 bg-white/80 backdrop-blur-sm border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-sky-600">15+</p>
                    <p className="text-xs text-slate-500">{a.stat1Label}</p>
                  </div>
                  <div className="w-px h-10 bg-slate-200" />
                  <div>
                    <p className="text-2xl font-bold text-sky-600">2,500+</p>
                    <p className="text-xs text-slate-500">{a.stat2Label}</p>
                  </div>
                  <div className="w-px h-10 bg-slate-200" />
                  <div>
                    <p className="text-2xl font-bold text-sky-600">98%</p>
                    <p className="text-xs text-slate-500">{a.stat3Label}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 w-20 h-20 bg-sky-500 rounded-2xl flex items-center justify-center shadow-lg shadow-sky-500/25">
              <div className="text-center">
                <p className="text-white text-2xl font-bold leading-none">4.9</p>
                <p className="text-sky-200 text-xs">{a.ratingLabel}</p>
              </div>
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-sky-600 mb-3 block">
              {a.sectionTag}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
              {a.title}
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">{a.p1}</p>
            <p className="text-slate-600 leading-relaxed mb-8">{a.p2}</p>

            <div className="space-y-3 mb-8">
              {a.creds.map((item, i) => (
                <motion.div
                  key={i}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                >
                  <CheckCircle2 className="w-5 h-5 text-sky-500 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-700">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
