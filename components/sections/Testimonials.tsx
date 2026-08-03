"use client";

import * as React from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Fade from "embla-carousel-fade";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StarRating } from "@/components/ui/StarRating";
import { testimonials } from "@/lib/data";
import { useLanguage } from "@/lib/contexts/language-context";

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 6000, stopOnInteraction: false }),
    Fade(),
  ]);
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const { t } = useLanguage();

  const onSelect = React.useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  React.useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-cream">
      <div className="section-shell">
        <SectionHeading
          kicker={t("testimonials.kicker")}
          title={t("testimonials.title")}
          description={t("testimonials.description")}
          align="center"
        />

        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="flex-[0_0_100%] min-w-0 pl-4 first:pl-0"
                >
                  <div className="max-w-4xl mx-auto">
                    <div className="grid md:grid-cols-[1fr_0.4fr] gap-8 items-center bg-white rounded-2xl p-8 md:p-12 shadow-card border border-sand">
                      <div>
                        <svg
                          className="h-12 w-12 text-gold/30 mb-4"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                        </svg>

                        <blockquote className="font-heading text-xl md:text-2xl text-ink leading-relaxed mb-6 italic">
                          &ldquo;{testimonial.text}&rdquo;
                        </blockquote>

                        <StarRating rating={testimonial.rating} className="mb-4" />

                        <div className="flex items-center gap-4">
                          <img
                            src={testimonial.avatar}
                            alt={testimonial.name}
                            className="w-12 h-12 rounded-full object-cover"
                            loading="lazy"
                          />
                          <div>
                            <p className="font-semibold text-ink">
                              {testimonial.name}
                            </p>
                            <p className="text-sm text-ink-muted">
                              {testimonial.role}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="hidden md:block">
                        <img
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          className="w-full h-[300px] object-cover rounded-2xl"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => emblaApi?.scrollTo(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === selectedIndex
                    ? "w-8 bg-forest"
                    : "w-2 bg-sand hover:bg-forest/50"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}