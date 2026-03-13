import React, { useEffect, useState } from "react";
import StarRating from "../components/StarRating";
import ProgressBar from "../components/ProgressBar";
import GoldDivider from "../components/GoldDivider";
import { scoreToStars, getPerformanceLabel } from "../utils/similarity";

export default function ResultPage({
  score,
  answers,
  levelData,
  gameType,
  onComplete,
  onRetry,
  onBack,
}) {
  const stars = scoreToStars(score);
  const perf = getPerformanceLabel(score, stars);
  const passed = stars >= 1;
  const [animIn, setAnimIn] = useState(false);
  const [showAnswers, setShowAnswers] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimIn(true), 100);
    return () => clearTimeout(t);
  }, []);

  const trophyEmoji = stars === 3 ? "🏆" : stars === 2 ? "🥈" : stars === 1 ? "🎖️" : "📜";

  // Stats for MCQ
  const mcqCorrect = gameType === "mcq" ? answers.filter((a) => a.isCorrect).length : null;
  const theoryAvg =
    gameType === "theory"
      ? Math.round(answers.reduce((s, a) => s + a.similarity, 0) / answers.length)
      : null;

  return (
    <div
      className="screen"
      style={{
        background: "var(--navy-800)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
      }}
    >
      <div
        className="screen-content"
        style={{
          width: "100%",
          padding: "28px 20px 40px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
        }}
      >
        {/* Main result card */}
        <div
          style={{
            width: "100%",
            maxWidth: 400,
            background: "var(--navy-600)",
            border: `2px solid ${passed ? "rgba(201,162,39,0.5)" : "var(--navy-400)"}`,
            borderRadius: 20,
            padding: 28,
            textAlign: "center",
            opacity: animIn ? 1 : 0,
            transform: animIn ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.5s cubic-bezier(0.4,0,0.2,1)",
            position: "relative",
            overflow: "hidden",
            boxShadow: passed ? "0 0 40px rgba(201,162,39,0.12)" : "none",
          }}
        >
          {passed && (
            <div
              style={{
                position: "absolute",
                top: 0, left: 0, right: 0,
                height: 3,
                background: "var(--gradient-gold)",
              }}
            />
          )}

          <div
            style={{
              fontSize: 56,
              marginBottom: 12,
              display: "inline-block",
              animation: animIn ? "starPop 0.5s 0.2s cubic-bezier(0.34,1.56,0.64,1) both" : "none",
            }}
          >
            {trophyEmoji}
          </div>

          <h2
            style={{
              fontFamily: "var(--font-display)",
              color: passed ? "var(--gold-500)" : "var(--slate-300)",
              fontSize: 22,
              margin: "0 0 6px",
              letterSpacing: 1,
            }}
          >
            {passed ? "Level Complete!" : "Not Qualified"}
          </h2>
          <p style={{ color: "var(--slate-300)", fontSize: 15, margin: "0 0 20px" }}>
            {perf.label}
          </p>

          {/* Stars */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: 20,
            }}
          >
            <StarRating count={stars} size={36} animated delay={400} />
          </div>

          <GoldDivider margin="0 0 20px" />

          {/* Stats */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 12,
              marginBottom: 20,
            }}
          >
            <div
              style={{
                background: "var(--navy-700)",
                borderRadius: 12,
                padding: "14px 10px",
              }}
            >
              <p style={{ color: "var(--slate-400)", fontSize: 11, margin: "0 0 4px", fontFamily: "var(--font-display)", letterSpacing: 1 }}>
                SCORE
              </p>
              <p
                style={{
                  color: passed ? "var(--green-light)" : "var(--red-light)",
                  fontFamily: "var(--font-display)",
                  fontSize: 30,
                  fontWeight: 700,
                  margin: "0 0 2px",
                }}
              >
                {score}
              </p>
              <p style={{ color: "var(--slate-500)", fontSize: 11, margin: 0 }}>out of 100</p>
            </div>

            <div style={{ background: "var(--navy-700)", borderRadius: 12, padding: "14px 10px" }}>
              {gameType === "mcq" ? (
                <>
                  <p style={{ color: "var(--slate-400)", fontSize: 11, margin: "0 0 4px", fontFamily: "var(--font-display)", letterSpacing: 1 }}>CORRECT</p>
                  <p style={{ color: "var(--gold-500)", fontFamily: "var(--font-display)", fontSize: 30, fontWeight: 700, margin: "0 0 2px" }}>
                    {mcqCorrect}/{answers.length}
                  </p>
                  <p style={{ color: "var(--slate-500)", fontSize: 11, margin: 0 }}>questions</p>
                </>
              ) : (
                <>
                  <p style={{ color: "var(--slate-400)", fontSize: 11, margin: "0 0 4px", fontFamily: "var(--font-display)", letterSpacing: 1 }}>
                    AVG MATCH
                  </p>
                  <p style={{ color: "var(--gold-500)", fontFamily: "var(--font-display)", fontSize: 30, fontWeight: 700, margin: "0 0 2px" }}>
                    {theoryAvg}%
                  </p>
                  <p style={{ color: "var(--slate-500)", fontSize: 11, margin: 0 }}>similarity</p>
                </>
              )}
            </div>
          </div>

          {/* Score bar */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ color: "var(--slate-400)", fontSize: 11 }}>Progress</span>
              <span style={{ color: "var(--slate-400)", fontSize: 11 }}>Pass mark: 60</span>
            </div>
            <ProgressBar
              value={score}
              height={8}
              color={
                passed
                  ? "linear-gradient(90deg, var(--gold-500), var(--gold-400))"
                  : "linear-gradient(90deg, var(--red-mid), var(--red-light))"
              }
            />
          </div>

          {/* Star guide */}
          <div
            style={{
              background: "var(--navy-700)",
              borderRadius: 10,
              padding: "10px 14px",
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: 4,
            }}
          >
            {[
              { range: "60–74", stars: 1 },
              { range: "75–89", stars: 2 },
              { range: "90–100", stars: 3 },
            ].map(({ range, stars: s }) => (
              <div key={s} style={{ textAlign: "center" }}>
                <p style={{ fontSize: 13, margin: "0 0 2px" }}>{"⭐".repeat(s)}</p>
                <p style={{ color: "var(--slate-400)", fontSize: 10, margin: 0 }}>{range} pts</p>
              </div>
            ))}
          </div>
        </div>

        {/* Per-question breakdown toggle */}
        {answers.length > 0 && (
          <div style={{ width: "100%", maxWidth: 400 }}>
            <button
              onClick={() => setShowAnswers(!showAnswers)}
              style={{
                width: "100%",
                background: "var(--navy-600)",
                border: "1px solid var(--navy-400)",
                borderRadius: 12,
                padding: "12px 16px",
                color: "var(--slate-200)",
                cursor: "pointer",
                fontSize: 14,
                fontFamily: "var(--font-body)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                transition: "all 0.2s",
              }}
            >
              <span>Question Breakdown</span>
              <span style={{ color: "var(--gold-500)" }}>{showAnswers ? "▲" : "▼"}</span>
            </button>

            {showAnswers && (
              <div
                className="animate-slideUp"
                style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 10 }}
              >
                {answers.map((ans, i) => {
                  const isPassed =
                    gameType === "mcq" ? ans.isCorrect : ans.similarity >= 60;
                  return (
                    <div
                      key={i}
                      style={{
                        background: "var(--navy-600)",
                        border: `1px solid ${isPassed ? "rgba(40,167,69,0.3)" : "rgba(220,53,69,0.25)"}`,
                        borderRadius: 12,
                        padding: 14,
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10 }}>
                        <p
                          style={{
                            color: "var(--slate-200)",
                            fontSize: 13,
                            margin: "0 0 6px",
                            lineHeight: 1.5,
                            flex: 1,
                          }}
                        >
                          <span style={{ color: "var(--gold-600)", fontFamily: "var(--font-display)" }}>
                            Q{i + 1}.{" "}
                          </span>
                          {ans.question.substring(0, 80)}{ans.question.length > 80 ? "..." : ""}
                        </p>
                        <span
                          style={{
                            color: isPassed ? "var(--green-light)" : "var(--red-light)",
                            fontSize: 13,
                            fontWeight: 600,
                            flexShrink: 0,
                          }}
                        >
                          {gameType === "mcq"
                            ? ans.isCorrect
                              ? "✓ Correct"
                              : "✗ Wrong"
                            : `${ans.similarity}%`}
                        </span>
                      </div>
                      {gameType === "mcq" && !ans.isCorrect && (
                        <p style={{ color: "var(--slate-400)", fontSize: 12, margin: 0 }}>
                          Correct: {ans.correctLabel}
                        </p>
                      )}
                      {gameType === "theory" && (
                        <div style={{ marginTop: 6 }}>
                          <ProgressBar
                            value={ans.similarity}
                            height={4}
                            color={
                              ans.similarity >= 60
                                ? "var(--green-mid)"
                                : "var(--red-mid)"
                            }
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Action buttons */}
        <div style={{ width: "100%", maxWidth: 400, display: "flex", flexDirection: "column", gap: 10 }}>
          <button
            onClick={() => onComplete(stars, score)}
            className="btn-primary"
          >
            {passed ? "→ BACK TO LEVEL MAP" : "← BACK TO MAP"}
          </button>
          <button
            onClick={onRetry}
            className="btn-outline"
          >
            🔄 RE-PRACTICE THIS LEVEL
          </button>
        </div>
      </div>
    </div>
  );
}
