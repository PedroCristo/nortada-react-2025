import { useEffect, useState } from "react";

// false: never show.
// true: show only within the dates below.
const SHOW_HOLIDAY_NOTICE = false;

const translations = {
  pt: {
    label: "Restaurante Nortada",
    title: "Estamos de férias",
    message:
      "Estaremos encerrados de 16 de novembro a 2 de dezembro, inclusive.",
    footer: "Voltamos no dia 3 de dezembro. Até breve!",
    button: "Compreendido",
    close: "Fechar aviso",
  },
  en: {
    label: "Restaurant Nortada",
    title: "A little holiday break",
    message:
      "We’ll be closed from 16 November to 2 December, inclusive.",
    footer: "We reopen on 3 December. See you soon!",
    button: "Got it",
    close: "Close notice",
  },
};

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Lisbon",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

function shouldShowHolidayNotice() {
  if (SHOW_HOLIDAY_NOTICE == true) return false;

  const parts = dateFormatter.formatToParts(new Date());

  const getPart = (type) =>
    parts.find((part) => part.type === type).value;

  const today = `${getPart("year")}-${getPart("month")}-${getPart("day")}`;

  return today >= "2026-11-16" && today <= "2026-12-02";
}

export default function MensagePopUp({
  language = "pt",
  delay = 3000,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const text = translations[language] || translations.pt;

  useEffect(() => {
    if (!shouldShowHolidayNotice()) {
      setIsOpen(false);
      return;
    }

    const timer = setTimeout(() => {
      setIsOpen(shouldShowHolidayNotice());
    }, delay);

    const interval = setInterval(() => {
      if (!shouldShowHolidayNotice()) {
        setIsOpen(false);
      }
    }, 1000);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [delay]);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  if (!isOpen || !shouldShowHolidayNotice()) {
    return null;
  }

  return (
    <div
      className="holiday-backdrop"
      onClick={() => setIsOpen(false)}
    >
      <section
        className="holiday-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="holiday-title"
        aria-describedby="holiday-message"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="holiday-close"
          aria-label={text.close}
          onClick={() => setIsOpen(false)}
          autoFocus
        >
          ×
        </button>

        <span className="holiday-icon" aria-hidden="true">
          <img
            src="/images/extras/nortada_logo_no_bg.png"
            alt=""
            className="img-fluid"
          />
        </span>

        <p className="holiday-label">{text.label}</p>

        <h2 id="holiday-title">{text.title}</h2>

        <p id="holiday-message" className="holiday-message">
          {text.message}
        </p>

        <p className="holiday-footer">{text.footer}</p>

        <button
          type="button"
          className="holiday-button"
          onClick={() => setIsOpen(false)}
        >
          {text.button}
        </button>
      </section>
    </div>
  );
}