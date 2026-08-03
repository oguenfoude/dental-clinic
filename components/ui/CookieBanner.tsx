"use client";

import * as React from "react";
import { Cookie, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/lib/contexts/language-context";

export function CookieBanner() {
  const [isVisible, setIsVisible] = React.useState(false);
  const { t } = useLanguage();

  React.useEffect(() => {
    const timer = setTimeout(() => {
      const consent = localStorage.getItem("cookie-consent");
      if (!consent) {
        setIsVisible(true);
      }
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem("cookie-consent", "declined");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 sm:p-6">
      <div className="section-shell">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-6 bg-white rounded-2xl shadow-elevated border border-sand">
          <Cookie className="h-8 w-8 text-forest shrink-0" />
          <div className="flex-1">
            <p className="text-sm text-ink">
              {t("cookie.message")}{" "}
              <a href="/privacy" className="text-forest underline">
                {t("cookie.policy")}
              </a>
            </p>
          </div>
          <div className="flex gap-2 shrink-0">
            <Button variant="ghost" size="sm" onClick={handleDecline}>
              {t("cookie.decline")}
            </Button>
            <Button size="sm" onClick={handleAccept}>
              {t("cookie.accept")}
            </Button>
          </div>
          <button
            onClick={handleDecline}
            className="absolute top-4 right-4 text-ink-muted hover:text-ink transition-colors"
            aria-label="Close cookie banner"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}