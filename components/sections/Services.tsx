"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Stethoscope,
  Cross,
  Smile,
  AlignLeft,
  Sparkles,
  Baby,
  ChevronDown,
  Check,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/lib/data";
import { useLanguage } from "@/lib/contexts/language-context";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Stethoscope,
  Cross,
  Smile,
  AlignLeft,
  Sparkles,
  Baby,
};

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  const [isExpanded, setIsExpanded] = React.useState(false);
  const Icon = iconMap[service.icon] || Stethoscope;
  const { t } = useLanguage();

  const serviceData = service.id as "therapy" | "implants" | "prosthetics" | "orthodontics" | "hygiene" | "children";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative bg-white rounded-2xl border-2 border-sand p-6 transition-all duration-300 hover:border-forest hover:-translate-y-1 hover:shadow-elevated"
    >
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-xl bg-forest/10 flex items-center justify-center shrink-0 group-hover:bg-forest group-hover:text-white transition-colors duration-300">
          <Icon className="h-6 w-6 text-forest group-hover:text-white transition-colors duration-300" />
        </div>
        <div className="flex-1">
          <h3 className="font-heading text-xl font-semibold text-ink mb-2">
            {t(`services.${serviceData}.title`)}
          </h3>
          <p className="text-ink-muted text-sm leading-relaxed">
            {t(`services.${serviceData}.description`)}
          </p>
        </div>
      </div>

      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center gap-2 text-sm font-medium text-forest hover:text-forest-dark transition-colors"
      >
        {isExpanded ? t("services.showLess") : t("services.learnMore")}
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-300 ${
            isExpanded ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <ul className="mt-4 space-y-2 border-t border-sand pt-4">
              {service.highlights.map((highlight, i) => (
                <li
                  key={i}
                  className="flex items-center gap-2 text-sm text-ink-muted"
                >
                  <Check className="h-4 w-4 text-forest shrink-0" />
                  {t(`services.${serviceData}.highlights.${i}`)}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="py-20 lg:py-28 bg-cream">
      <div className="section-shell">
        <SectionHeading
          kicker={t("services.kicker")}
          title={t("services.title")}
          description={t("services.description")}
          align="center"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}