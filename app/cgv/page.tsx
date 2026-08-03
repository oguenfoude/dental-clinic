import type { Metadata } from "next";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Conditions Generales de Vente",
  description: `Conditions generales de vente du ${siteConfig.name}. Tarifs, modalites de paiement et conditions dannulation.`,
};

export default function CGVPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="font-heading text-4xl font-bold text-ink mb-8">
          Conditions Generales de Vente
        </h1>

        <div className="prose prose-lg max-w-none text-ink-muted space-y-8">
          <section>
            <h2 className="font-heading text-2xl font-semibold text-ink mb-4">
              1. Objet
            </h2>
            <p>
              Les presentes Conditions Generales de Vente (CGV) regissent les relations contractuelles
              entre {siteConfig.name} et ses patients dans le cadre de la prestation de soins dentaires.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-semibold text-ink mb-4">
              2. Tarifs
            </h2>
            <p>
              Les tarifs de nos soins sont conformes a la nomenclature de l&apos;Assurance Maladie.
              Les honoraires sont fixes librement dans le cadre du regime liberal.
            </p>
            <p>Principaux tarifs indicatifs :</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Consultation et bilan : 23,00 EUR</li>
              <li>Detartrage : 35,00 EUR</li>
              <li>Blanchiment dentaire : a partir de 450,00 EUR</li>
              <li>Implant dentaire : a partir de 1 200,00 EUR</li>
              <li>Couronne en porcelaine : a partir de 500,00 EUR</li>
              <li>Orthodontie (traitement complet) : a partir de 2 000,00 EUR</li>
            </ul>
            <p className="mt-4">
              Ces tarifs sont donnés a titre indicatif. Le devis detaille sera remis avant tout
              traitement. Certains actes peuvent faire l&apos;objet d&apos;une prise en charge partielle
              ou totale par l&apos;Assurance Maladie et/ou votre mutuelle.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-semibold text-ink mb-4">
              3. Modalites de paiement
            </h2>
            <p>Nous acceptons les modes de paiement suivants :</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Especes</li>
              <li>Carte bancaire (Visa, Mastercard, American Express)</li>
              <li>Cheque bancaire</li>
              <li>Virement bancaire</li>
            </ul>
            <p className="mt-4">
              Le reglement est exigible a la fin de chaque seance de soins, sauf accord special
              ou plan de paiement prealablement convenu.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-semibold text-ink mb-4">
              4. Prise en charge et mutuelle
            </h2>
            <p>
              Nous sommes conventionnes par l&apos;Assurance Maladie. Les soins/remboursement
              dependent de votre contrat de mutuelle. Nous vous recommandons de vous rapprocher
              de votre organisme complementaire avant tout traitement.
            </p>
            <p>
              Nous pouvonsrealiser une demande de prise en charge aupres de votre mutuelle
              avant le debut du traitement.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-semibold text-ink mb-4">
              5. Annulation et report
            </h2>
            <p>
              Tout rendez-vous annule ou reporte moins de 48 heures avant la date prevue pourra
              donner lieu a la facturation des frais de reservation, sauf cas de force majeure
              (certificat medical requis).
            </p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-semibold text-ink mb-4">
              6. Devis
            </h2>
            <p>
              Conformement au Code de la Consommation, un devis detaille et gratuit vous sera
              remis pour tout acte dont le depot depasse 70,00 EUR. Le devis est valable pendant
              3 mois a compter de sa date d&apos;etablissement.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-semibold text-ink mb-4">
              7. Reclamations
            </h2>
            <p>
              En cas de reclamation, vous pouvez nous contacter a : {siteConfig.email}
            </p>
            <p className="mt-4">
              Vous pouvez egalement vous adresser au Conseil Departemental de l&apos;Ordre des
              Chirurgiens-Dentistes du {siteConfig.postalCode}.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-semibold text-ink mb-4">
              8. Droit applicable
            </h2>
            <p>
              Les presentes CGV sont soumises au droit francais. En cas de litige, les parties
              s&apos;engagent a rechercher une solution amiable avant toute action judiciaire.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
