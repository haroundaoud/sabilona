"use client";

import { createContext, ReactNode, useContext, useEffect, useState } from "react";

interface AccessibilityContextType {
  highContrast: boolean;
  toggleContrast: () => void;
  speak: (text: string) => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export const AccessibilityProvider = ({ children }: { children: ReactNode }) => {
  const [highContrast, setHighContrast] = useState(false);

  const toggleContrast = () => setHighContrast((prev) => !prev);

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

  // Active ou désactive le mode haute visibilité
  useEffect(() => {
    document.body.classList.toggle("high-contrast", highContrast);
  }, [highContrast]);

  return (
    <AccessibilityContext.Provider value={{ highContrast, toggleContrast, speak }}>
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) throw new Error("useAccessibility doit être utilisé dans un AccessibilityProvider");
  return context;
};
