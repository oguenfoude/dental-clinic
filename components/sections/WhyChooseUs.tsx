"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Shield,
  Award,
  Clock,
  Heart,
  Stethoscope,
  Users,
  Smile,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { advantages } from "@/lib/data";
import { useLanguage } from "@/lib/contexts/language-context";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Shield,
  Award,
  Clock,
  Heart,
  Stethoscope,
  Users,
  Smile,
};

export function WhyChooseUs() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="section-shell">
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-16 items-start">
          <SectionHeading
            kicker={t("whyChooseUs.kicker")}
            title={t("whyChooseUs.title")}
            description={t("whyChooseUs.description")}
          />

          <div className="grid sm:grid-cols-2 gap-4">
            {advantages.map((advantage, index) => {
              const Icon = iconMap[advantage.icon] || Shield;
              return (
                <motion.div
                  key={advantage.key}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                  className="group p-5 rounded-xl border border-sand hover:border-forest/30 hover:shadow-card transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-forest/10 flex items-center justify-center mb-3 group-hover:bg-forest group-hover:text-white transition-colors duration-300">
                    <Icon className="h-5 w-5 text-forest group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-ink mb-1">
                    {t(`whyChooseUs.${advantage.key}.title`)}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {t(`whyChooseUs.${advantage.key}.description`)}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}