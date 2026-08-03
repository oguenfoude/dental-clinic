"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface FormFieldProps
  extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
  label: string;
  error?: string;
  as?: "input" | "textarea";
  id: string;
}

const FormField = React.forwardRef<HTMLInputElement | HTMLTextAreaElement, FormFieldProps>(
  ({ className, label, error, as = "input", id, ...props }, ref) => {
    const fieldId = id;
    const errorId = `${fieldId}-error`;

    return (
      <div className="space-y-2">
        <label
          htmlFor={fieldId}
          className="block text-sm font-medium text-ink"
        >
          {label}
        </label>
        {as === "textarea" ? (
          <textarea
            id={fieldId}
            className={cn(
              "flex min-h-[120px] w-full rounded-xl border-2 border-sand bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-muted/50 transition-colors duration-200",
              "focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20",
              error && "border-error focus:border-error focus:ring-error/20",
              className
            )}
            aria-invalid={!!error}
            aria-describedby={error ? errorId : undefined}
            ref={ref as React.Ref<HTMLTextAreaElement>}
            {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
          />
        ) : (
          <input
            id={fieldId}
            className={cn(
              "flex h-12 w-full rounded-xl border-2 border-sand bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-muted/50 transition-colors duration-200",
              "focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20",
              error && "border-error focus:border-error focus:ring-error/20",
              className
            )}
            aria-invalid={!!error}
            aria-describedby={error ? errorId : undefined}
            ref={ref as React.Ref<HTMLInputElement>}
            {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
          />
        )}
        {error && (
          <p id={errorId} className="text-sm text-error" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }
);
FormField.displayName = "FormField";

export { FormField };