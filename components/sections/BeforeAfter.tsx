"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { beforeAfterCases } from "@/lib/data";

function CompareCard({
  title,
  description,
  beforeImage,
  afterImage,
}: {
  title: string;
  description: string;
  beforeImage: string;
  afterImage: string;
}) {
  const [sliderPosition, setSliderPosition] = React.useState(50);
  const [isDragging, setIsDragging] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const handleMove = React.useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  const handleMouseDown = () => {
    setIsDragging(true);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  React.useEffect(() => {
    const handleGlobalMouseUp = () => setIsDragging(false);
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (isDragging) handleMove(e.clientX);
    };

    if (isDragging) {
      document.addEventListener("mouseup", handleGlobalMouseUp);
      document.addEventListener("mousemove", handleGlobalMouseMove);
    }

    return () => {
      document.removeEventListener("mouseup", handleGlobalMouseUp);
      document.removeEventListener("mousemove", handleGlobalMouseMove);
    };
  }, [isDragging, handleMove]);

  return (
    <div className="relative rounded-2xl overflow-hidden bg-white shadow-card border border-sand">
      <div
        ref={containerRef}
        className="relative h-[300px] md:h-[400px] cursor-col-resize select-none"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseUp}
      >
        <img
          src={afterImage}
          alt={`${title} - Apres`}
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
          loading="lazy"
          decoding="async"
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${sliderPosition}%` }}
        >
          <img
            src={beforeImage}
            alt={`${title} - Avant`}
            className="absolute inset-0 w-full h-full object-cover"
            style={{ width: containerRef.current?.offsetWidth || "100%" }}
            draggable={false}
            loading="lazy"
            decoding="async"
          />
        </div>

        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-elevated flex items-center justify-center cursor-col-resize">
            <svg
              className="w-5 h-5 text-forest"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path d="M8 4l-6 8 6 8M16 4l6 8-6 8" />
            </svg>
          </div>
        </div>

        <div className="absolute top-4 left-4 px-3 py-1 bg-ink/80 text-white text-xs font-medium rounded-full">
          Avant
        </div>
        <div className="absolute top-4 right-4 px-3 py-1 bg-forest text-white text-xs font-medium rounded-full">
          Apres
        </div>
      </div>

      <div className="p-6">
        <h3 className="font-heading text-xl font-semibold text-ink mb-2">
          {title}
        </h3>
        <p className="text-ink-muted text-sm">{description}</p>
      </div>
    </div>
  );
}

export function BeforeAfter() {
  return (
    <section id="results" className="py-20 lg:py-28 bg-white">
      <div className="section-shell">
        <SectionHeading
          kicker="Avant & Apres"
          title="Transformer les Sourires"
          description="Decouvrez les resultats incroyables que nos patients ont obtenus avec nos traitements."
          align="center"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {beforeAfterCases.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <CompareCard
                title={item.title}
                description={item.description}
                beforeImage={item.beforeImage}
                afterImage={item.afterImage}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}