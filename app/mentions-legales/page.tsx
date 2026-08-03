import type { Metadata } from "next";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Mentions Legales",
  description: `Mentions legales du site ${siteConfig.name}. Informations sur l'editeur, l'hebergeur et les conditions d'utilisation.`,
};

export default function MentionsLegalesPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="font-heading text-4xl font-bold text-ink mb-8">
          Mentions Legales
        </h1>

        <div className="prose prose-lg max-w-none text-ink-muted space-y-8">
          <section>
            <h2 className="font-heading text-2xl font-semibold text-ink mb-4">
              1. Editeur du site
            </h2>
            <p>
              Le present site est edite par :<br />
              <strong>{siteConfig.name}</strong><br />
              Adresse : {siteConfig.address}<br />
              Telephone : {siteConfig.phone}<br />
              Email : {siteConfig.email}<br />
              SIRET : 123 456 789 00012<br />
              Conseil National de l&apos;Ordre des Chirurgiens-Dentistes : {siteConfig.name}
            </p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-semibold text-ink mb-4">
              2. Directeur de la publication
            </h2>
            <p>
              Le directeur de la publication est {siteConfig.name}, Representant Legal.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-semibold text-ink mb-4">
              3. Hebergeur
            </h2>
            <p>
              Ce site est heberge par :<br />
              <strong>Vercel Inc.</strong><br />
              340 S Lemon Ave #4133<br />
              Walnut, CA 91789<br />
              Etats-Unis
            </p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-semibold text-ink mb-4">
              4. Propriete intellectuelle
            </h2>
            <p>
              L&apos;ensemble du contenu de ce site (textes, images, graphismes, logos, icons, sons, logiciels)
              est la propriete exclusive de {siteConfig.name} ou de ses partenaires et est protege par les lois
              francaises et internationales relatives a la propriete intellectuelle.
            </p>
            <p>
              Toute reproduction totale ou partielle de ce contenu est strictement interdite sans
              autorisation prealable ecrite.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-semibold text-ink mb-4">
              5. Donnees personnelles
            </h2>
            <p>
              Conformement au Reglement General sur la Protection des Donnees (RGPD) et a la loi
              Informatique et Libertes, vous disposez de droits sur vos donnees personnelles.
            </p>
            <p>
              Pour plus d&apos;informations, consultez notre{" "}
              <a href="/privacy" className="text-forest underline">
                Politique de Confidentialite
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-semibold text-ink mb-4">
              6. Cookies
            </h2>
            <p>
              Ce site utilise des cookies pour ameliorer votre experience de navigation.
              Vous pouvez gerer vos preferences de cookies a tout moment via le bandeau de consentement.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-semibold text-ink mb-4">
              7. Conditions Generales d&apos;Utilisation
            </h2>
            <p>
              L&apos;utilisation du present site implique l&apos;acceptation pleine et entiere des
              conditions generales d&apos;utilisation decrites ci-apres. Ces conditions d&apos;utilisation
              sont susceptibles d&apos;etre modifiees a tout moment.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-semibold text-ink mb-4">
              8. Contact
            </h2>
            <p>
              Pour toute question relative aux mentions legales, vous pouvez nous contacter a :<br />
              Email : {siteConfig.email}<br />
              Telephone : {siteConfig.phone}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
