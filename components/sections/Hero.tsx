"use client";

import * as React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Star, Users, Award, Shield } from "lucide-react";
import { siteConfig, stats } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/lib/contexts/language-context";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  },
};

export function Hero() {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const { t } = useLanguage();

  const y = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-cream via-white to-cream"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-96 h-96 bg-forest/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-gold/10 rounded-full blur-3xl" />
      </div>

      <div className="section-shell relative z-10 py-20 lg:py-0">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            style={{ opacity }}
          >
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-forest/10 rounded-full text-sm font-medium text-forest">
                <Award className="h-4 w-4" />
                {t("hero.kicker")}
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold tracking-tight text-ink mb-6 text-balance"
            >
              {t("hero.tagline1")}{" "}
              <span className="text-forest italic">{t("hero.tagline2")}</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg lg:text-xl text-ink-muted leading-relaxed mb-8 max-w-xl"
            >
              {t("hero.description")}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <Button href="#contact" size="lg">
                {t("hero.cta1")}
                <ArrowRight className="h-5 w-5" />
              </Button>
              <Button href="#services" variant="secondary" size="lg">
                {t("hero.cta2")}
              </Button>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-6 text-sm text-ink-muted"
            >
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </div>
                <span>{t("hero.rating")}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-forest" />
                <span>
                  {stats[0].value.toLocaleString()}+ {t("hero.patients")}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-forest" />
                <span>100% {t("hero.sterilization")}</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.3,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative"
          >
            <div className="relative rounded-[2rem] overflow-hidden shadow-elevated">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&h=900&fit=crop"
                alt="Interieur moderne de la clinique dentaire"
                className="w-full h-[400px] lg:h-[500px] object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/20 to-transparent" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-elevated border border-sand"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-forest/10 flex items-center justify-center">
                  <Award className="h-6 w-6 text-forest" />
                </div>
                <div>
                  <p className="font-semibold text-ink">
                    10+ {t("hero.years")}
                  </p>
                  <p className="text-sm text-ink-muted">
                    {t("hero.excellence")}
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="absolute -top-4 -right-4 bg-white rounded-2xl p-4 shadow-elevated border border-sand"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                  <Shield className="h-6 w-6 text-gold" />
                </div>
                <div>
                  <p className="font-semibold text-ink">5,000+</p>
                  <p className="text-sm text-ink-muted">
                    {t("hero.procedures")}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}