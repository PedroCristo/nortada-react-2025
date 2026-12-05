
import { useEffect, useState } from "react";
import { POPUP_CONFIG } from "../../popupConfig";

const portugalFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Lisbon",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export default function useCompanySchedule(
  scheduleMessages,
  language = "pt"
) {
  const [schedule, setSchedule] = useState({
    isOpen: false,
    message: "",
    color: "",
  });

  const {
    closed,
    tuesdayClosed,
    openingSoon,
    open,
  } = scheduleMessages;

  useEffect(() => {
    const updateSchedule = () => {
      // Get current date and time in Portugal.
      const parts = portugalFormatter.formatToParts(new Date());

      const getPart = (type) =>
        parts.find((part) => part.type === type).value;

      const year = getPart("year");
      const month = getPart("month");
      const day = getPart("day");

      const today = `${year}-${month}-${day}`;

      const time =
        Number(getPart("hour")) +
        Number(getPart("minute")) / 60;

      // Get weekday using the Portugal calendar date.
      const weekday = new Date(
        Date.UTC(
          Number(year),
          Number(month) - 1,
          Number(day)
        )
      ).getUTCDay();

      const closedMessage =
        closed || (language === "en" ? "Closed" : "Encerrado");

      let message = closedMessage;
      let color = "#CE3333";
      let isOpen = false;

      // Holiday closure configuration.
      // Only POPUP_CONFIG.holiday is used here.
      const holiday = POPUP_CONFIG.holiday;

      const isHolidayClosure =
        holiday?.enabled === true &&
        today >= holiday.start &&
        today <= holiday.end;

      // Holiday closure takes priority over normal opening hours.
      if (isHolidayClosure) {
        message = closedMessage;

        // Christmas Day: closed every year.
      } else if (month === "12" && day === "25") {
        message = closedMessage;

        // Tuesday: closed.
      } else if (weekday === 2) {
        message = tuesdayClosed || closedMessage;

        // Monday: 12:00–15:00.
      } else if (weekday === 1) {
        if (time >= 8 && time < 12) {
          message = openingSoon;
        } else if (time >= 12 && time < 15) {
          isOpen = true;
          message = open;
          color = "#15EB07";
        }

        // Wednesday–Sunday: 12:00–22:30.
      } else {
        if (time >= 8 && time < 12) {
          message = openingSoon;
        } else if (time >= 12 && time < 22.5) {
          isOpen = true;
          message = open;
          color = "#15EB07";
        }
      }

      setSchedule({
        isOpen,
        message,
        color,
      });
    };

    // Run immediately.
    updateSchedule();

    // Update every minute.
    const interval = setInterval(updateSchedule, 60_000);

    return () => clearInterval(interval);

  }, [
    closed,
    tuesdayClosed,
    openingSoon,
    open,
    language,
  ]);

  return schedule;
}
