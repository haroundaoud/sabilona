"use client";
import * as feather from "feather-icons";
import { motion } from "framer-motion";
import { useEffect } from "react";

export default function ServiceSection() {
  useEffect(() => {
    feather.replace();
  }, []);

  const cards = [
    {
      title: "Présentation du service",
      icon: "info",
      content: (
        <>
          L’attribution de la carte de handicap varie selon le type et le degré
          du handicap, désigné par un symbole horizontal :
          <ul className="list-disc pl-6 mt-2 text-sm">
            <li>Un seul trait : handicap léger</li>
            <li>Deux traits : handicap moyen</li>
            <li>Trois traits : handicap profond</li>
          </ul>
          <p className="mt-2">
            La durée de validité de la carte est fixée de <b>5 à 10 ans</b> sur
            proposition du médecin traitant et après approbation de la commission
            régionale.
          </p>
        </>
      ),
      color: "from-blue-500 to-blue-700",
    },
    {
      title: "Cadre juridique",
      icon: "file-text",
      content: (
        <>
          <p>
            Décret n° <b>2005-3086</b> du 29 novembre 2005 relatif à la création
            des commissions régionales des personnes handicapées, à la fixation
            des critères de handicap et aux conditions attribution de la carte.
          </p>
          <p className="mt-2">
            Modifié par le décret n° <b>2006-1859</b> du 03 juillet 2006.
          </p>
        </>
      ),
      color: "from-indigo-500 to-purple-600",
    },
    {
      title: "Composantes du dossier",
      icon: "folder",
      content: (
        <ul className="list-disc pl-6 text-sm space-y-1">
          <li>
            Une demande écrite au nom du Ministre chargé des Affaires Sociales
          </li>
          <li>
            Une copie de la carte d’identité nationale (ou du tuteur pour les
            mineurs)
          </li>
          <li>Deux photos d’identité</li>
          <li>
            Un certificat médical délivré par le médecin traitant selon le modèle
            officiel.
          </li>
        </ul>
      ),
      color: "from-cyan-500 to-teal-600",
    },
    {
      title: "Dépôt et délais",
      icon: "clock",
      content: (
        <>
          <p>
            Le dossier se dépose auprès de{" "}
            <b>l’unité locale de promotion sociale</b> compétente.
          </p>
          <p className="mt-2">
            Réponse dans un <b>délai de 45 jours</b> après dépôt, après étude par
            la Commission Régionale.
          </p>
        </>
      ),
      color: "from-amber-500 to-orange-600",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-gray-100 text-gray-800 font-sans">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Title */}
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-[#003366] mb-14">
          Carte de Handicap — Informations Utiles
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.25,
                ease: "easeOut",
              }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.05,
                rotateX: 3,
                rotateY: 3,
                transition: { type: "spring", stiffness: 150, damping: 12 },
              }}
              className="relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-transform overflow-hidden group"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Halo effect */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-20 transition-opacity`}
              />

              {/* Content */}
              <div className="relative z-10 p-8 flex flex-col h-full">
                <div className="flex items-center space-x-4 mb-5">
                  <div
                    className={`p-4 rounded-full bg-gradient-to-br ${card.color} text-white shadow-md transform group-hover:scale-110 transition-transform`}
                  >
                    <i data-feather={card.icon} className="w-5 h-5"></i>
                  </div>
                  <h3 className="text-lg font-semibold text-[#003366]">
                    {card.title}
                  </h3>
                </div>

                <div className="text-gray-700 text-sm leading-relaxed flex-grow">
                  {card.content}
                </div>

                {/* Decorative line */}
                <div
                  className={`mt-6 h-1 w-20 bg-gradient-to-r ${card.color} rounded-full group-hover:w-32 transition-all`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
