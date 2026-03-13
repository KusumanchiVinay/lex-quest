import React from "react";
import ProgressBar from "./ProgressBar";

export default function TopBar({
  onBack,
  backLabel = "← Back",
  title,
  subtitle,
  progressValue,   // 0–100, optional
  rightContent,
}) {
  return (
    <div
      style={{
        background: "var(--navy-700)",
        borderBottom: "1px solid var(--navy-500)",
        padding: "12px 16px",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {onBack && (
          <button
            onClick={onBack}
            className="btn-ghost"
            style={{ padding: "6px 12px", fontSize: 13, flexShrink: 0 }}
          >
            {backLabel}
          </button>
        )}
        <div style={{ flex: 1, minWidth: 0 }}>
          {progressValue !== undefined ? (
            <>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 4,
                }}
              >
                <span
                  style={{
                    color: "var(--slate-200)",
                    fontSize: 12,
                    fontFamily: "var(--font-display)",
                    letterSpacing: "0.5px",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {title}
                </span>
                {subtitle && (
                  <span style={{ color: "var(--gold-500)", fontSize: 12, flexShrink: 0 }}>
                    {subtitle}
                  </span>
                )}
              </div>
              <ProgressBar value={progressValue} height={5} />
            </>
          ) : (
            <div>
              {title && (
                <p
                  style={{
                    color: "var(--gold-500)",
                    fontFamily: "var(--font-display)",
                    fontSize: 14,
                    margin: 0,
                    letterSpacing: "0.5px",
                  }}
                >
                  {title}
                </p>
              )}
              {subtitle && (
                <p style={{ color: "var(--slate-300)", fontSize: 12, margin: 0 }}>{subtitle}</p>
              )}
            </div>
          )}
        </div>
        {rightContent && <div style={{ flexShrink: 0 }}>{rightContent}</div>}
      </div>
    </div>
  );
}
