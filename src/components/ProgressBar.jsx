import React, { useEffect, useRef } from "react";

export default function ProgressBar({
  value = 0,        // 0–100
  height = 8,
  color = "linear-gradient(90deg, #c9a227, #FFD700)",
  trackColor = "#1a2235",
  borderRadius = 6,
  animate = true,
  label,
  labelColor = "#8a9bb0",
}) {
  const fillRef = useRef(null);

  useEffect(() => {
    if (fillRef.current && animate) {
      fillRef.current.style.width = `${Math.min(100, Math.max(0, value))}%`;
    }
  }, [value, animate]);

  return (
    <div>
      {label && (
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
          {typeof label === "string" ? (
            <span style={{ color: labelColor, fontSize: 13 }}>{label}</span>
          ) : label}
        </div>
      )}
      <div
        style={{
          background: trackColor,
          borderRadius,
          height,
          overflow: "hidden",
          position: "relative",
        }}
      >
        <div
          ref={fillRef}
          style={{
            height: "100%",
            borderRadius,
            background: color,
            width: animate ? "0%" : `${Math.min(100, Math.max(0, value))}%`,
            transition: animate ? "width 0.7s cubic-bezier(0.4,0,0.2,1)" : "none",
          }}
        />
      </div>
    </div>
  );
}
