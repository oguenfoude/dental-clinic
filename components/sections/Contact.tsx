"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Loader2,
  CheckCircle,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FormField } from "@/components/ui/FormField";
import { Button } from "@/components/ui/Button";
import { siteConfig, services } from "@/lib/data";
import { formatPhone, cn } from "@/lib/utils";
import { useLanguage } from "@/lib/contexts/language-context";

const bookingSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  service: z.string().min(1, "Please select a service"),
  date: z.string().min(1, "Please select a date"),
  message: z.string().optional(),
  consent: z
    .boolean()
    .refine((val) => val === true, "You must agree to our terms"),
});

type BookingFormData = z.infer<typeof bookingSchema>;

export function Contact() {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const { t } = useLanguage();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
  });

  const phoneValue = watch("phone");

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    setValue("phone", formatted, { shouldValidate: true });
  };

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
    reset();
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white">
      <div className="section-shell">
        <SectionHeading
          kicker={t("contact.kicker")}
          title={t("contact.title")}
          description={t("contact.description")}
          align="center"
        />

        <div className="grid lg:grid-cols-[1fr_0.8fr] gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl border border-sand p-6 md:p-8 shadow-card"
          >
            {isSubmitted ? (
              <div className="text-center py-12">
                <CheckCircle className="h-16 w-16 text-forest mx-auto mb-4" />
                <h3 className="font-heading text-2xl font-semibold text-ink mb-2">
                  {t("contact.form.success")}
                </h3>
                <p className="text-ink-muted mb-6">
                  {t("contact.form.successMessage")}
                </p>
                <Button onClick={() => setIsSubmitted(false)}>
                  {t("contact.form.bookAnother")}
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <FormField
                  id="name"
                  label={t("contact.form.nameLabel")}
                  placeholder={t("contact.form.namePlaceholder")}
                  error={errors.name?.message}
                  {...register("name")}
                />

                <FormField
                  id="phone"
                  label={t("contact.form.phoneLabel")}
                  type="tel"
                  placeholder={t("contact.form.phonePlaceholder")}
                  error={errors.phone?.message}
                  {...register("phone", { onChange: handlePhoneChange })}
                />

                <div className="space-y-2">
                  <label
                    htmlFor="service"
                    className="block text-sm font-medium text-ink"
                  >
                    {t("contact.form.serviceLabel")}
                  </label>
                  <select
                    id="service"
                    className={cn(
                      "flex h-12 w-full rounded-xl border-2 border-sand bg-white px-4 py-3 text-sm text-ink transition-colors duration-200",
                      "focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20",
                      errors.service &&
                        "border-error focus:border-error focus:ring-error/20"
                    )}
                    {...register("service")}
                  >
                    <option value="">{t("contact.form.serviceDefault")}</option>
                    {services.map((service) => (
                      <option key={service.id} value={service.id}>
                        {t(service.title)}
                      </option>
                    ))}
                  </select>
                  {errors.service?.message && (
                    <p className="text-sm text-error" role="alert">
                      {errors.service.message}
                    </p>
                  )}
                </div>

                <FormField
                  id="date"
                  label={t("contact.form.dateLabel")}
                  type="date"
                  error={errors.date?.message}
                  {...register("date")}
                />

                <FormField
                  id="message"
                  label={t("contact.form.messageLabel")}
                  as="textarea"
                  placeholder={t("contact.form.messagePlaceholder")}
                  {...register("message")}
                />

                <div className="space-y-2">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      className="mt-1 h-4 w-4 rounded border-sand text-forest focus:ring-forest"
                      {...register("consent")}
                    />
                    <span className="text-sm text-ink-muted">
                      {t("contact.form.consent")}{" "}
                      <a href="/privacy" className="text-forest underline">
                        {t("contact.form.privacy")}
                      </a>
                    </span>
                  </label>
                  {errors.consent?.message && (
                    <p className="text-sm text-error" role="alert">
                      {errors.consent.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  size="lg"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      {t("contact.form.submitting")}
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5" />
                      {t("contact.form.submit")}
                    </>
                  )}
                </Button>
              </form>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="bg-forest text-white rounded-2xl p-6 md:p-8">
              <h3 className="font-heading text-xl font-semibold mb-6">
                {t("contact.info.title")}
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 shrink-0 mt-0.5" />
                  <span className="text-white/80">{siteConfig.address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0" />
                  <a
                    href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    {siteConfig.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0" />
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    {siteConfig.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="h-5 w-5 shrink-0 mt-0.5" />
                  <div className="text-white/80">
                    <p>{t("contact.info.monFri")}</p>
                    <p>{t("contact.info.sat")}</p>
                    <p>{t("contact.info.sun")}</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-cream rounded-2xl p-6 md:p-8">
              <h3 className="font-heading text-xl font-semibold text-ink mb-4">
                {t("contact.location.title")}
              </h3>
              <div className="aspect-video rounded-xl overflow-hidden bg-sand">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.9916279352848!2d2.3202976161060283!3d48.86609597928747!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e0940e5dd4b%3A0x38298f2b7a194e4e!2sRue%20de%20la%20Paix%2C%2075002%20Paris!5e0!3m2!1sfr!2sfr!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localisation de la clinique"
                />
              </div>
            </div>

            <Button
              href={siteConfig.social.whatsapp}
              variant="secondary"
              className="w-full"
              size="lg"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              {t("contact.whatsapp")}
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}