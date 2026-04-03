"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Bone, Activity, Zap, Shield, Scissors, HeartPulse } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";

const icons = [Bone, Activity, Zap, Shield, Scissors, HeartPulse];
const colors = [
  { card: "bg-sky-50 text-sky-600 border-sky-100", icon: "bg-sky-100" },
  { card: "bg-violet-50 text-violet-600 border-violet-100", icon: "bg-violet-100" },
  { card: "bg-amber-50 text-amber-600 border-amber-100", icon: "bg-amber-100" },
  { card: "bg-emerald-50 text-emerald-600 border-emerald-100", icon: "bg-emerald-100" },
  { card: "bg-rose-50 text-rose-600 border-rose-100", icon: "bg-rose-100" },
  { card: "bg-cyan-50 text-cyan-600 border-cyan-100", icon: "bg-cyan-100" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function Services() {
  const { tr } = useLang();
  const s = tr.services;

  return (
    <section id="services" className="py-20 md:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-sky-600 mb-3 block">
            {s.sectionTag}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">{s.title}</h2>
          <p className="text-slate-500 text-lg">{s.subtitle}</p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {s.items.map((item, i) => {
            const Icon = icons[i];
            const c = colors[i];
            return (
              <motion.div key={i} variants={cardVariants}>
                <Card className={`h-full border ${c.card} hover:shadow-md transition-shadow duration-300 group`}>
                  <CardContent className="p-6">
                    <div className={`w-12 h-12 rounded-xl ${c.icon} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <p className="text-xs font-medium text-slate-400 mb-1">{item.subtitle}</p>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Link href="/book">
            <Button className="bg-sky-600 hover:bg-sky-700 text-white rounded-full px-8 h-11">
              {s.cta}
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
