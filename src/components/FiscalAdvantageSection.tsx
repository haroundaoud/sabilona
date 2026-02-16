"use client";

import { motion } from "framer-motion";
import {
  Bus,
  Car,
  ClipboardCheck,
  Eye,
  FileText,
  ShieldCheck,
  Users,
  Volume2,
} from "lucide-react";
import { useState } from "react";

export default function FiscalAdvantageSection() {
  const [highContrast, setHighContrast] = useState(false);

  // Fonction de lecture vocale
  const speak = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel(); // Stop previous speech
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "fr-FR";
      utterance.rate = 1;
      window.speechSynthesis.speak(utterance);
    } else {
      alert("La lecture vocale n’est pas supportée sur ce navigateur.");
    }
  };

  const cards = [
    {
      icon: <Car className="w-8 h-8 text-blue-600" aria-hidden="true" />,
      title: "Réduction du droit de consommation",
      content: `Les personnes handicapées résidentes en Tunisie bénéficient d’une réduction sur les droits de consommation pour les véhicules adaptés.`,
    },
    {
      icon: <FileText className="w-8 h-8 text-blue-600" aria-hidden="true" />,
      title: "Pièces exigibles",
      content: `Carte d’handicapé valide, rapport médical détaillé, permis de conduire, procès-verbal, carte grise, et autres pièces justificatives.`,
    },
    {
      icon: (
        <ClipboardCheck className="w-8 h-8 text-green-600" aria-hidden="true" />
      ),
      title: "Dépôt & Octroi",
      content: `Le dossier peut être déposé au bureau des avantages fiscaux. L’avantage est octroyé par le Directeur Général des Douanes et renouvelable tous les 5 ans.`,
    },
    {
      icon: <Users className="w-8 h-8 text-green-600" aria-hidden="true" />,
      title: "Immatriculation & conduite",
      content: `Le véhicule est immatriculé dans la série RS et ne peut être conduit que par le bénéficiaire ou son conducteur assistant.`,
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-yellow-500" aria-hidden="true" />,
      title: "Cession & Décès",
      content: `Le véhicule ne peut être cédé avant 5 ans sans autorisation. En cas de décès, l’avantage reste acquis aux héritiers.`,
    },
    {
      icon: <Bus className="w-8 h-8 text-purple-600" aria-hidden="true" />,
      title: "Transport collectif (bus & véhicules 8-9 places)",
      content: `Les associations agréées bénéficient d’exonérations fiscales et doivent mentionner “Transport des handicapés” sur la carte grise.`,
    },
  ];

  return (
    <section
      className={`relative py-20 px-6 overflow-hidden transition-all duration-300 ${
        highContrast
          ? "bg-black text-yellow-200"
          : "bg-gradient-to-b from-blue-50 to-white text-gray-800"
      }`}
      aria-labelledby="fiscal-advantages-title"
      role="region"
    >
      {/* ==== En-tête ==== */}
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex justify-between items-center mb-10">
          <motion.h2
            id="fiscal-advantages-title"
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className={`text-4xl md:text-5xl font-extrabold text-center flex-1 ${
              highContrast ? "text-yellow-400" : "text-blue-900"
            }`}
          >
            Avantages fiscaux pour les personnes handicapées physiques
          </motion.h2>

          {/* Bouton mode accessibilité */}
          <button
            onClick={() => setHighContrast(!highContrast)}
            className={`ml-4 p-3 rounded-full shadow focus:outline-none focus:ring-4 ${
              highContrast
                ? "bg-yellow-400 text-black"
                : "bg-blue-800 text-white hover:bg-blue-900"
            }`}
            aria-label="Basculer le mode haute visibilité"
          >
            <Eye className="w-6 h-6" />
          </button>
        </div>

        {/* ==== Grille de cartes ==== */}
        <div
          className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-8 ${
            highContrast ? "text-lg" : "text-base"
          }`}
        >
          {cards.map((card, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true, amount: 0.3 }}
              className={`rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-transform duration-300 border-l-4 ${
                highContrast
                  ? "bg-gray-900 border-yellow-400 hover:scale-105"
                  : "bg-white border-blue-500 hover:-translate-y-2"
              }`}
              tabIndex={0}
              aria-labelledby={`card-title-${index}`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  {card.icon}
                  <h3
                    id={`card-title-${index}`}
                    className={`text-xl font-semibold ${
                      highContrast ? "text-yellow-400" : "text-blue-800"
                    }`}
                  >
                    {card.title}
                  </h3>
                </div>

                {/* Bouton lecture vocale */}
                <button
                  onClick={() => speak(card.title + ". " + card.content)}
                  className={`p-2 rounded-full focus:outline-none focus:ring-4 ${
                    highContrast
                      ? "bg-yellow-500 text-black"
                      : "bg-blue-100 text-blue-600 hover:bg-blue-200"
                  }`}
                  aria-label={`Lire la carte ${card.title}`}
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>

              <p>{card.content}</p>
            </motion.article>
          ))}
        </div>

        {/* ==== Lien final ==== */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <a
            href="https://www.douane.gov.tn"
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 font-semibold py-3 px-8 rounded-full shadow-md transition-all focus:outline-none focus:ring-4 ${
              highContrast
                ? "bg-yellow-400 text-black focus:ring-yellow-300"
                : "bg-blue-800 text-white hover:bg-blue-900 focus:ring-blue-300"
            }`}
          >
            🔗 Consulter le site officiel des Douanes Tunisiennes
          </a>
        </motion.div>
      </div>
    </section>
  );
}
