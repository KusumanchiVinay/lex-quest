import React from "react";

export default function GoldDivider({ margin = "16px 0" }) {
  return (
    <div
      style={{
        height: 1,
        background: "linear-gradient(90deg, transparent, #c9a227 30%, #c9a227 70%, transparent)",
        margin,
        border: "none",
        opacity: 0.7,
      }}
    />
  );
}
