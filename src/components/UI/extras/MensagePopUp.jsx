import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { POPUP_CONFIG } from "../../../../popupConfig";
import { POPUP_MESSAGES } from "../../../data/global/messages-popup";

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Lisbon",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

function shouldShowNotice(notice) {
  const config = POPUP_CONFIG[notice];

  if (!config || config.enabled !== true) {
    return false;
  }

  const parts = dateFormatter.formatToParts(new Date());

  const getPart = (type) => parts.find((part) => part.type === type).value;

  const today = `${getPart("year")}-${getPart("month")}-${getPart("day")}`;

  return today >= config.start && today <= config.end;
}

export default function MensagePopUp({ language = "pt", delay = 3000 }) {
  const [activeNotice, setActiveNotice] = useState(null);

  useEffect(() => {
    const availableNotices = ["holiday", "specialNotice"];

    const notice = availableNotices.find((item) => shouldShowNotice(item));

    if (!notice) {
      setActiveNotice(null);
      return;
    }

    const timer = setTimeout(() => {
      const currentNotice = availableNotices.find((item) =>
        shouldShowNotice(item)
      );

      setActiveNotice(currentNotice || null);
    }, delay);

    const interval = setInterval(() => {
      const currentNotice = availableNotices.find((item) =>
        shouldShowNotice(item)
      );

      if (!currentNotice) {
        setActiveNotice(null);
      }
    }, 1000);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [delay]);

  useEffect(() => {
    if (!activeNotice) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setActiveNotice(null);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [activeNotice]);

  const text =
    POPUP_MESSAGES[activeNotice]?.[language] ||
    POPUP_MESSAGES[activeNotice]?.pt;

  const config = POPUP_CONFIG[activeNotice];

  if (!activeNotice || !text || !shouldShowNotice(activeNotice)) {
    return null;
  }

  return (
    <div className="holiday-backdrop" onClick={() => setActiveNotice(null)}>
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
          onClick={() => setActiveNotice(null)}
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

        <h2
          id="holiday-title"
          className="title"
          style={{ whiteSpace: "pre-line" }}
        >
          {text.title}
        </h2>

        <p
          id="holiday-message"
          className="holiday-message"
          style={{ whiteSpace: "pre-line" }}
        >
          {text.message}
        </p>

        <p className="holiday-footer">{text.footer}</p>

        {config?.link === true && text.linkUrl && (
          <Link
            to={text.linkUrl}
            className="holiday-link holiday-button"
            onClick={() => setActiveNotice(null)}
          >
            {text.linkTitle}
          </Link>
        )}

        <button
          type="button"
          className="holiday-button"
          onClick={() => setActiveNotice(null)}
        >
          {text.button}
        </button>
      </section>
    </div>
  );
}
