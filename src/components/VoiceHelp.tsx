"use client";

import { HelpCircle, Volume2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function VoiceHelp() {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  // Lecture vocale
  const speak = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "fr-FR";
      window.speechSynthesis.speak(utterance);
    } else {
      alert("La lecture vocale n’est pas supportée sur ce navigateur.");
    }
  };

  // Fermer avec la touche ESC
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  // Focus dans le modal
  useEffect(() => {
    if (open && dialogRef.current) {
      dialogRef.current.focus();
    }
  }, [open]);

  return (
    <>
      {/* ✅ Bouton flottant d’aide vocale */}
      <button
        aria-label="Aide vocale"
        onClick={() => {
          setOpen(true);
          speak(
            "Bienvenue sur HandiGuide. Ce site aide les personnes en situation de handicap à accéder aux ressources, formations et avantages disponibles."
          );
        }}
        className="fixed bottom-6 right-6 z-50 bg-blue-700 hover:bg-blue-800 text-white p-3 rounded-full shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-300 transition"
      >
        <HelpCircle className="w-6 h-6" />
      </button>

      {/* ✅ Fenêtre modale d’aide */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="help-title"
          aria-describedby="help-desc"
          tabIndex={-1}
          ref={dialogRef}
          className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
        >
          <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-lg mx-4 relative">
            {/* Bouton de fermeture */}
            <button
              onClick={() => setOpen(false)}
              aria-label="Fermer la fenêtre d’aide"
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 id="help-title" className="text-xl font-semibold text-blue-800 mb-3">
              Aide vocale et navigation accessible
            </h2>

            <p id="help-desc" className="text-gray-700 leading-relaxed mb-4">
              Ce site est conçu pour être accessible à tous. 
              Vous pouvez activer le mode haute visibilité, utiliser la lecture vocale, 
              et naviguer facilement avec le clavier (Tab / Entrée / Échap).
            </p>

            <button
              onClick={() =>
                speak(
                  "Ce site est conçu pour être accessible à tous. Vous pouvez activer le mode haute visibilité, utiliser la lecture vocale, et naviguer facilement avec le clavier."
                )
              }
              className="inline-flex items-center gap-2 bg-blue-700 text-white px-4 py-2 rounded-full hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 transition"
            >
              <Volume2 className="w-5 h-5" /> Lire le message
            </button>
          </div>
        </div>
      )}
    </>
  );
}
