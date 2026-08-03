"use client";

import * as React from "react";
import { Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/contexts/language-context";

export function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();
  const [isOpen, setIsOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200",
          "border border-sand hover:border-forest hover:bg-forest/5",
          isOpen && "border-forest bg-forest/5"
        )}
        aria-label="Switch language"
        aria-expanded={isOpen}
      >
        <Globe className="h-4 w-4 text-forest" />
        <span className="text-ink">{locale.toUpperCase()}</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-32 bg-white rounded-xl shadow-elevated border border-sand overflow-hidden z-50">
          <button
            onClick={() => {
              setLocale("fr");
              setIsOpen(false);
            }}
            className={cn(
              "w-full flex items-center gap-2 px-4 py-2.5 text-sm transition-colors",
              locale === "fr"
                ? "bg-forest/10 text-forest font-medium"
                : "text-ink hover:bg-sand/50"
            )}
          >
            <span className="text-base">🇫🇷</span>
            <span>Francais</span>
          </button>
          <button
            onClick={() => {
              setLocale("en");
              setIsOpen(false);
            }}
            className={cn(
              "w-full flex items-center gap-2 px-4 py-2.5 text-sm transition-colors",
              locale === "en"
                ? "bg-forest/10 text-forest font-medium"
                : "text-ink hover:bg-sand/50"
            )}
          >
            <span className="text-base">🇬🇧</span>
            <span>English</span>
          </button>
        </div>
      )}
    </div>
  );
}