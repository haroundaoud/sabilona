"use client";

import { Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function FloatingVoiceAssistant() {
  const [speaking, setSpeaking] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [activeElement, setActiveElement] = useState<HTMLElement | null>(null);
  const [voiceElements, setVoiceElements] = useState<HTMLElement[]>([]);
  const [hoverMode, setHoverMode] = useState(true);

  // Draggable position
  const [position, setPosition] = useState({ x: 20, y: 20 });
  const dragRef = useRef<HTMLDivElement | null>(null);
  const offsetRef = useRef({ x: 0, y: 0 });
  const draggingRef = useRef(false);

  // Detect elements dynamically
  useEffect(() => {
    const updateVoiceElements = () => {
      const elements = Array.from(
        document.querySelectorAll<HTMLElement>(
          "[data-voice], p, h1, h2, h3, h4, h5, h6, li, a, button"
        )
      );
      setVoiceElements(elements);
    };

    updateVoiceElements();

    const observer = new MutationObserver(updateVoiceElements);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, []);

  // Hover-to-read
  useEffect(() => {
    if (!hoverMode) return;

    const handleMouseEnter = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      if (!el || !voiceElements.includes(el)) return;
      if (activeElement) activeElement.style.outline = "";
      setActiveElement(el);
      el.style.outline = "3px solid #0ff";
      speak(el.innerText || el.dataset.voice || "Élément sélectionné");
    };

    document.addEventListener("mouseenter", handleMouseEnter, true);
    return () => document.removeEventListener("mouseenter", handleMouseEnter, true);
  }, [voiceElements, activeElement, hoverMode]);

  // Focus-to-read for keyboard & screen readers
  useEffect(() => {
    const handleFocus = (e: FocusEvent) => {
      const el = e.target as HTMLElement;
      if (!voiceElements.includes(el)) return;
      if (activeElement) activeElement.style.outline = "";
      setActiveElement(el);
      el.style.outline = "3px solid #0ff";
      speak(el.innerText || el.dataset.voice || "Élément sélectionné");
    };
    document.addEventListener("focusin", handleFocus);
    return () => document.removeEventListener("focusin", handleFocus);
  }, [voiceElements, activeElement]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") navigateElement("next");
      if (e.key === "ArrowUp") navigateElement("prev");
      if (e.key === "Escape") stopSpeaking();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [voiceElements, activeElement]);

  // Draggable handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    draggingRef.current = true;
    offsetRef.current = { x: e.clientX - position.x, y: e.clientY - position.y };
  };
  const handleMouseMove = (e: MouseEvent) => {
    if (!draggingRef.current) return;
    setPosition({ x: e.clientX - offsetRef.current.x, y: e.clientY - offsetRef.current.y });
  };
  const handleMouseUp = () => (draggingRef.current = false);

  const handleTouchStart = (e: React.TouchEvent) => {
    draggingRef.current = true;
    const touch = e.touches[0];
    offsetRef.current = { x: touch.clientX - position.x, y: touch.clientY - position.y };
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    if (!draggingRef.current) return;
    const touch = e.touches[0];
    setPosition({ x: touch.clientX - offsetRef.current.x, y: touch.clientY - offsetRef.current.y });
  };
  const handleTouchEnd = () => (draggingRef.current = false);

  const speak = (text: string) => {
    if ("speechSynthesis" in window && text) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "fr-FR";
      setSpeaking(true);
      utterance.onend = () => setSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
    setSpeaking(false);
  };

  const toggleContrast = () => {
  setHighContrast(!highContrast);
  document.body.classList.toggle("high-contrast", !highContrast); // ✅ use body
};


  const navigateElement = (direction: "next" | "prev") => {
    if (!activeElement || voiceElements.length === 0) return;
    const idx = voiceElements.indexOf(activeElement);
    let target: HTMLElement;
    if (direction === "next") target = voiceElements[idx + 1] || voiceElements[0];
    else target = voiceElements[idx - 1] || voiceElements[voiceElements.length - 1];

    if (activeElement) activeElement.style.outline = "";
    setActiveElement(target);
    target.style.outline = "3px solid #0ff";
    target.scrollIntoView({ behavior: "smooth", block: "center" });
    speak(target.innerText || target.dataset.voice || "Élément sélectionné");
  };

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  return (
    <>
      <div
        ref={dragRef}
        style={{ left: position.x, top: position.y }}
        className="fixed z-50 flex flex-col items-center gap-3 cursor-grab"
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {!speaking ? (
          <button
            onClick={() => activeElement && speak(activeElement.innerText)}
            className="p-4 rounded-full bg-blue-600 text-white shadow-lg hover:bg-blue-700"
            aria-label="Lire l’élément sélectionné"
          >
            <Volume2 size={24} />
          </button>
        ) : (
          <button
            onClick={stopSpeaking}
            className="p-4 rounded-full bg-red-600 text-white shadow-lg hover:bg-red-700"
            aria-label="Arrêter la lecture"
          >
            <VolumeX size={24} />
          </button>
        )}

        <button
          onClick={toggleContrast}
          className="p-3 rounded-full bg-yellow-500 text-white shadow-lg hover:bg-yellow-600"
          aria-label="Activer / Désactiver contraste élevé"
        >
          {highContrast ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <div className="flex flex-col gap-2 mt-2">
          <button
            onClick={() => navigateElement("prev")}
            className="p-2 rounded-md bg-gray-200 hover:bg-gray-300"
            aria-label="Élément précédent"
          >
            ▲
          </button>
          <button
            onClick={() => navigateElement("next")}
            className="p-2 rounded-md bg-gray-200 hover:bg-gray-300"
            aria-label="Élément suivant"
          >
            ▼
          </button>
        </div>

        <button
          onClick={() => setHoverMode(!hoverMode)}
          className="mt-2 p-2 rounded-md bg-purple-500 text-white shadow-lg hover:bg-purple-600"
          aria-label="Activer / désactiver lecture au survol"
        >
          {hoverMode ? "Hover ON" : "Hover OFF"}
        </button>
      </div>

      {/* Screen reader live region */}
      <div aria-live="polite" className="sr-only">
        {activeElement?.innerText}
      </div>
    </>
  );
}
