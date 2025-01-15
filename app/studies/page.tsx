"use client";

import { useEffect } from "react";

const CalendlyEmbed = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <div
      className="calendly-inline-widget"
      data-url="https://calendly.com/razvysme/30min"
      style={{ minWidth: "320px", height: "630px" }}
    ></div>
  );
};

export default CalendlyEmbed;
