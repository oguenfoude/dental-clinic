"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { navLinks, siteConfig } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { useLanguage } from "@/lib/contexts/language-context";

export function Header() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const { t } = useLanguage();

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  React.useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled
            ? "glass border-b border-sand/50 shadow-card"
            : "bg-transparent"
        )}
      >
        <div className="section-shell flex items-center justify-between h-16 lg:h-20">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-forest flex items-center justify-center">
              <svg
                className="w-5 h-5 text-white"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2C8 2 6 5 6 8C6 11 5 14 4 16C3 18 2 20 2 21C2 22 3 23 4 23C5 23 6 22 7 20C8 18 9 16 10 16C11 16 12 18 13 20C14 22 15 23 16 23C17 23 18 22 18 21C18 20 17 18 16 16C15 14 14 11 14 8C14 5 12 2 12 2Z" />
              </svg>
            </div>
            <span className="font-heading text-xl font-semibold text-ink">
              {siteConfig.name}
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ink-muted hover:text-forest transition-colors duration-200"
              >
                {t(link.label)}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <LanguageSwitcher />
            <a
              href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
              className="flex items-center gap-2 text-sm font-medium text-ink"
            >
              <Phone className="h-4 w-4 text-forest" />
              {siteConfig.phone}
            </a>
            <Button href="#contact" size="sm">
              {t("hero.cta1")}
            </Button>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <LanguageSwitcher />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-ink hover:text-forest transition-colors"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-ink/20 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="absolute top-16 left-0 right-0 bg-white border-b border-sand shadow-elevated animate-in slide-in-from-top duration-300">
            <nav className="section-shell py-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-lg font-medium text-ink hover:text-forest transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {t(link.label)}
                </Link>
              ))}
              <div className="pt-4 border-t border-sand">
                <a
                  href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
                  className="flex items-center gap-2 text-ink mb-4"
                >
                  <Phone className="h-5 w-5 text-forest" />
                  {siteConfig.phone}
                </a>
                <Button
                  href="#contact"
                  className="w-full"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {t("hero.cta1")}
                </Button>
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}