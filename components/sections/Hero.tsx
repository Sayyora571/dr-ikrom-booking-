"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Shield, Award, Clock } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

export function Hero() {
  const { tr } = useLang();
  const h = tr.hero;

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-sky-900">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-80 h-80 bg-sky-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-sky-600/10 rounded-full blur-3xl" />
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge className="bg-sky-500/20 text-sky-300 border-sky-500/30 mb-6 text-xs font-medium px-3 py-1">
                {h.badge}
              </Badge>
            </motion.div>

            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              {h.title1}{" "}
              <span className="text-sky-400">{h.title2}</span>{" "}
              {h.title3}
            </motion.h1>

            <motion.p
              className="text-lg text-slate-300 leading-relaxed mb-8 max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {h.subtitle}
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Link href="/book">
                <Button
                  size="lg"
                  className="bg-sky-500 hover:bg-sky-400 text-white rounded-full px-8 h-12 text-base font-semibold shadow-lg shadow-sky-500/25 w-full sm:w-auto"
                >
                  {h.cta}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <a href="#about">
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full px-8 h-12 text-base border-slate-600 text-slate-200 hover:bg-slate-700 hover:text-white w-full sm:w-auto bg-transparent"
                >
                  {h.learnMore}
                </Button>
              </a>
            </motion.div>

            <motion.div
              className="flex flex-wrap gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              {[
                { icon: Shield, label: h.trust1 },
                { icon: Award, label: h.trust2 },
                { icon: Clock, label: h.trust3 },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-slate-400">
                  <Icon className="w-4 h-4 text-sky-400" />
                  <span className="text-sm">{label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Stats card */}
          <motion.div
            className="hidden lg:block"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/10">
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { value: "2,500+", label: h.stat1 },
                    { value: "98%", label: h.stat2 },
                    { value: "15+", label: h.stat3 },
                    { value: "500+", label: h.stat4 },
                  ].map(({ value, label }) => (
                    <div key={label} className="text-center p-4 rounded-2xl bg-white/5 border border-white/10">
                      <p className="text-3xl font-bold text-sky-400 mb-1">{value}</p>
                      <p className="text-sm text-slate-400">{label}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 rounded-2xl bg-sky-500/10 border border-sky-500/20">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-sky-500/20 flex items-center justify-center shrink-0">
                      <span className="text-xl">👨‍⚕️</span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">Dr. Allaberdiyev Ikrom</p>
                      <p className="text-xs text-slate-400">{h.docTitle}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span key={star} className="text-amber-400 text-sm">★</span>
                    ))}
                    <span className="text-xs text-slate-400 ml-1">{h.ratingText}</span>
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 bg-sky-500 text-white rounded-2xl px-4 py-2 shadow-lg">
                <p className="text-xs font-medium">{h.nextSlot}</p>
                <p className="text-sm font-bold">{h.nextSlotVal}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-6 h-10 border-2 border-slate-500 rounded-full flex items-start justify-center pt-2"
        >
          <div className="w-1 h-2 bg-sky-400 rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
