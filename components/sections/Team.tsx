"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { team } from "@/lib/data";
import { useLanguage } from "@/lib/contexts/language-context";

function TeamCard({
  member,
  index,
}: {
  member: (typeof team)[0];
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group"
    >
      <div className="relative rounded-2xl overflow-hidden mb-4">
        <img
          src={member.image}
          alt={member.name}
          className="w-full h-[320px] object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex items-center gap-2">
            <div className="px-3 py-1 bg-gold rounded-full text-xs font-semibold text-ink">
              {member.experience}+ ans
            </div>
          </div>
        </div>
      </div>

      <h3 className="font-heading text-xl font-semibold text-ink group-hover:text-forest transition-colors">
        {member.name}
      </h3>
      <p className="text-sm font-medium text-forest mb-2">{member.role}</p>
      <p className="text-sm text-ink-muted leading-relaxed">{member.bio}</p>
    </motion.article>
  );
}

export function Team() {
  const { t } = useLanguage();

  return (
    <section id="team" className="py-20 lg:py-28 bg-cream">
      <div className="section-shell">
        <SectionHeading
          kicker={t("team.kicker")}
          title={t("team.title")}
          description={t("team.description")}
          align="center"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <TeamCard key={member.name} member={member} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}