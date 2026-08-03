"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { siteConfig } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/lib/contexts/language-context";

export function FinalCTA() {
  const { t } = useLanguage();

  return (
    <section className="relative py-20 lg:py-28 bg-ink overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1920&h=1080&fit=crop"
          alt="Clinique dentaire"
          className="w-full h-full object-cover opacity-20"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/80" />
      </div>

      <div className="section-shell relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-semibold text-white mb-6 text-balance">
            {t("cta.title")}
          </h2>
          <p className="text-lg text-white/70 mb-8 max-w-2xl mx-auto">
            {t("cta.description")}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="#contact" size="lg">
              {t("cta.book")}
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button
              href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
              variant="secondary"
              size="lg"
              className="border-white/30 text-white hover:bg-white hover:text-ink"
            >
              <Phone className="h-5 w-5" />
              {t("cta.call")}
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}