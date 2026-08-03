import type { Metadata } from "next";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Politique de Confidentialite",
  description: `Politique de confidentialite du ${siteConfig.name}. Protection de vos donnees personnelles conformement au RGPD.`,
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="font-heading text-4xl font-bold text-ink mb-8">
          Politique de Confidentialite
        </h1>

        <div className="prose prose-lg max-w-none text-ink-muted space-y-8">
          <section>
            <h2 className="font-heading text-2xl font-semibold text-ink mb-4">
              1. Responsable du traitement
            </h2>
            <p>
              Le responsable du traitement des donnees personnelles est :<br />
              <strong>{siteConfig.name}</strong><br />
              Adresse : {siteConfig.address}<br />
              Email : {siteConfig.email}<br />
              Telephone : {siteConfig.phone}
            </p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-semibold text-ink mb-4">
              2. Donnees collectees
            </h2>
            <p>Nous collectons les donnees suivantes dans le cadre de nos services :</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Donnees d&apos;identification</strong> : nom, prenom, adresse email, numero de telephone
              </li>
              <li>
                <strong>Donnees de sante</strong> : antecedents medicaux, traitements dentaires en cours,
                radiographies dentaires (uniquement avec votre consentement explicite)
              </li>
              <li>
                <strong>Donnees de connexion</strong> : adresse IP, cookies, pages visitees sur notre site
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-semibold text-ink mb-4">
              3. Finalites du traitement
            </h2>
            <p>Vos donnees personnelles sont traitees pour :</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>La gestion de vos rendez-vous et le suivi de vos soins dentaires</li>
              <li>La communication avec vous (confirmation de rendez-vous, rappels)</li>
              <li>L&apos;amelioration de nos services et de votre experience</li>
              <li>Le respect de nos obligations legales et reglementaires</li>
              <li>L&apos;envoi de newsletters (uniquement avec votre consentement)</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-semibold text-ink mb-4">
              4. Base legale du traitement
            </h2>
            <p>Le traitement de vos donnees repose sur :</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Votre consentement explicite</li>
              <li>L&apos;execution du contrat de soins dentaires</li>
              <li>Notre obligation legale de conservation des dossiers medicaux</li>
              <li>Notre interet legitimate a ameliorer nos services</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-semibold text-ink mb-4">
              5. Conservation des donnees
            </h2>
            <p>
              Conformement a la reglementation en vigueur, les dossiers medicaux dentaires sont conserves
              pendant <strong>20 ans</strong> a compter du dernier acte medical (28 ans pour les mineurs).
            </p>
            <p>
              Les donnees de connexion du site web sont conservees pendant 13 mois maximum.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-semibold text-ink mb-4">
              6. Vos droits
            </h2>
            <p>Conformement au RGPD et a la loi Informatique et Libertes, vous disposez des droits suivants :</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Droit d&apos;acces</strong> : obtenir une copie de vos donnees personnelles
              </li>
              <li>
                <strong>Droit de rectification</strong> : corriger les donnees inexactes
              </li>
              <li>
                <strong>Droit a l&apos;effacement</strong> : demander la suppression de vos donnees (sous reserve des obligations de conservation)
              </li>
              <li>
                <strong>Droit a la portabilite</strong> : recevoir vos donnees dans un format structure
              </li>
              <li>
                <strong>Droit d&apos;opposition</strong> : vous opposer au traitement de vos donnees
              </li>
              <li>
                <strong>Droit de limitation</strong> : demander la limitation du traitement
              </li>
            </ul>
            <p className="mt-4">
              Pour exercer vos droits, contactez-nous a : {siteConfig.email}
            </p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-semibold text-ink mb-4">
              7. Securite des donnees
            </h2>
            <p>
              Nous mettons en oeuvre les mesures techniques et organisationnelles appropriees pour proteger
              vos donnees personnelles contre tout acces non autorise, perte, alteration ou divulgation.
              Ces mesures incluent :
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Chiffrement SSL/TLS pour les communications</li>
              <li>Hebergeur certifie HDS (Hebergeur de Donnees de Sante) pour les donnees medicales</li>
              <li>Acces restreint aux donnees personnelles</li>
              <li>Formation du personnel a la protection des donnees</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-semibold text-ink mb-4">
              8. Contact
            </h2>
            <p>
              Pour toute question relative a la protection de vos donnees personnelles, vous pouvez nous
              contacter a :<br />
              Email : {siteConfig.email}<br />
              Telephone : {siteConfig.phone}
            </p>
            <p className="mt-4">
              Vous pouvez egalement deposer une plainte aupres de la CNIL :{" "}
              <a
                href="https://www.cnil.fr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-forest underline"
              >
                www.cnil.fr
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
