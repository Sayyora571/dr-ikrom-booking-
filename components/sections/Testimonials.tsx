"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

const avatars = ["MS", "CR", "PN"];

export function Testimonials() {
  const { tr } = useLang();
  const tm = tr.testimonials;

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-sky-600 mb-3 block">
            {tm.sectionTag}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">{tm.title}</h2>
          <p className="text-slate-500 text-lg">{tm.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tm.reviews.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <Card className="h-full border border-slate-100 hover:shadow-lg transition-shadow duration-300 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-400 to-sky-600" />
                <CardContent className="p-6 flex flex-col h-full">
                  <Quote className="w-8 h-8 text-sky-100 mb-4" />
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <span key={j} className="text-amber-400 text-sm">★</span>
                    ))}
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed flex-1 mb-6">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                    <div className="w-10 h-10 rounded-full bg-sky-600 flex items-center justify-center shrink-0">
                      <span className="text-xs font-bold text-white">{avatars[i]}</span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{t.name}, {t.age}</p>
                      <p className="text-xs text-sky-600">{t.procedure}</p>
                    </div>
                    <span className="ml-auto text-xs text-slate-400">{t.date}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {[
            { value: "4.9 / 5", label: tm.stat1 },
            { value: "320+", label: tm.stat2 },
            { value: "98%", label: tm.stat3 },
            { value: "100%", label: tm.stat4 },
          ].map(({ value, label }) => (
            <div key={label} className="text-center p-6 rounded-2xl bg-sky-50 border border-sky-100">
              <p className="text-2xl font-bold text-sky-700 mb-1">{value}</p>
              <p className="text-xs text-slate-500">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
