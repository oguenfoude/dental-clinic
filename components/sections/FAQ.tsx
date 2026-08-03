"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AccordionItem } from "@/components/ui/AccordionItem";
import { faqItems } from "@/lib/data";
import { useLanguage } from "@/lib/contexts/language-context";

export function FAQ() {
  const [openIndex, setOpenIndex] = React.useState(0);
  const { t } = useLanguage();

  return (
    <section id="faq" className="py-20 lg:py-28 bg-cream">
      <div className="section-shell">
        <div className="grid lg:grid-cols-[0.35fr_0.65fr] gap-12 lg:gap-16">
          <SectionHeading
            kicker={t("faq.kicker")}
            title={t("faq.title")}
            description={t("faq.description")}
          />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl border border-sand p-6 md:p-8"
          >
            {faqItems.map((item, index) => (
              <AccordionItem
                key={index}
                question={item.question}
                answer={item.answer}
                isOpen={openIndex === index}
                onToggle={() =>
                  setOpenIndex(openIndex === index ? -1 : index)
                }
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}