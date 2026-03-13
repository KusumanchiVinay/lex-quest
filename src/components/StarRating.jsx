import React, { useState, useEffect } from "react";

/**
 * StarRating — displays 1–3 stars with pop animation
 * Props: count (0–3), size, animated, delay
 */
export default function StarRating({ count = 0, size = 28, animated = false, delay = 0 }) {
  const [visible, setVisible] = useState(!animated);

  useEffect(() => {
    if (animated) {
      const t = setTimeout(() => setVisible(true), delay);
      return () => clearTimeout(t);
    }
  }, [animated, delay]);

  return (
    <div style={{ display: "flex", gap: size * 0.18, alignItems: "center" }}>
      {[1, 2, 3].map((s, i) => {
        const filled = s <= count;
        const animDelay = animated ? `${delay + i * 180}ms` : "0ms";
        return (
          <span
            key={s}
            style={{
              fontSize: size,
              display: "inline-block",
              opacity: visible ? 1 : 0,
              filter: filled ? "none" : "grayscale(1) opacity(0.22)",
              animation: animated && visible ? `starPop 0.45s ${animDelay} var(--ease-bounce, cubic-bezier(0.34,1.56,0.64,1)) both` : "none",
              textShadow: filled ? `0 0 ${size * 0.5}px rgba(255,215,0,0.5)` : "none",
              transition: "filter 0.3s",
            }}
          >
            ⭐
          </span>
        );
      })}
    </div>
  );
}
