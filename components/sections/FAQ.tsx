"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";

export function FAQ() {
  const { tr } = useLang();
  const f = tr.faq;

  return (
    <section id="contact" className="py-20 md:py-28 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-sky-600 mb-3 block">
            {f.sectionTag}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">{f.title}</h2>
          <p className="text-slate-500 text-lg">{f.subtitle}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Accordion className="space-y-3">
            {f.items.map((item, i) => (
              <AccordionItem
                key={i}
                value={i}
                className="bg-white border border-slate-200 rounded-xl px-6 shadow-sm"
              >
                <AccordionTrigger className="text-left text-sm font-semibold text-slate-800 hover:text-sky-600 py-4 hover:no-underline">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-slate-600 leading-relaxed pb-4">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        <motion.div
          className="mt-14 text-center bg-gradient-to-br from-sky-600 to-sky-700 rounded-3xl p-10 text-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="text-2xl font-bold mb-3">{f.cta.title}</h3>
          <p className="text-sky-100 mb-6 text-sm max-w-md mx-auto">{f.cta.subtitle}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/book">
              <Button className="bg-white text-sky-700 hover:bg-sky-50 rounded-full px-8 font-semibold">
                {f.cta.btn1}
              </Button>
            </Link>
            <Button
              variant="outline"
              className="border-sky-300 text-white hover:bg-sky-500 rounded-full px-8 bg-transparent"
            >
              {f.cta.btn2}
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
