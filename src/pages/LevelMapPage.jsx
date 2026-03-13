import React, { useState } from "react";
import StarRating from "../components/StarRating";
import ProgressBar from "../components/ProgressBar";
import GoldDivider from "../components/GoldDivider";
import { USER_TYPE_CONFIG, QUESTIONS } from "../data/questions";
import { isLevelUnlocked, getLevelProgress } from "../utils/storage";

export default function LevelMapPage({ user, onSelectLevel, onLogout, onOpenDashboard }) {
  const { userType } = user;
  const config = USER_TYPE_CONFIG[userType];
  const levels = QUESTIONS[userType] || [];
  const [shakeLevel, setShakeLevel] = useState(null);

  const totalStars = user.totalStars || 0;
  const maxStars = levels.length * 3;
  const progressPct = maxStars > 0 ? (totalStars / maxStars) * 100 : 0;

  function handleLevelClick(levelData) {
    const unlocked = isLevelUnlocked(user, userType, levelData.level);
    if (!unlocked) {
      setShakeLevel(levelData.level);
      setTimeout(() => setShakeLevel(null), 600);
      return;
    }
    onSelectLevel(levelData);
  }

  const completedLevels = levels.filter(
    (l) => getLevelProgress(user, `${userType}_level_${l.level}`)?.stars > 0
  ).length;

  return (
    <div
      className="screen"
      style={{ background: "var(--navy-800)" }}
    >
      {/* Header */}
      <div
        style={{
          background: "var(--navy-700)",
          borderBottom: "1px solid var(--navy-500)",
          padding: "14px 18px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 32 }}>⚖️</span>
            <div>
              <h1
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--gold-500)",
                  fontSize: 18,
                  margin: 0,
                  letterSpacing: 2,
                }}
              >
                LEX QUEST
              </h1>
              <p style={{ color: "var(--slate-300)", fontSize: 11, margin: 0, letterSpacing: 2 }}>
                {config.icon} {config.label.toUpperCase()} TRACK
              </p>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ textAlign: "right" }}>
              <p
                style={{
                  color: "var(--gold-400)",
                  fontSize: 13,
                  margin: "0 0 1px",
                  fontFamily: "var(--font-display)",
                }}
              >
                ⭐ {totalStars}/{maxStars}
              </p>
              <p style={{ color: "var(--orange-dark)", fontSize: 13, margin: 0, fontFamily: "var(--font-display)" }}>
                🔥 {user.streak || 1}
              </p>
            </div>
            <button
              onClick={onOpenDashboard}
              className="btn-outline"
              style={{ padding: "6px 10px", fontSize: 12, marginLeft: 8 }}
            >
              Dashboard
            </button>
            <button
              onClick={onLogout}
              className="btn-ghost"
              style={{ padding: "6px 10px", fontSize: 12 }}
            >
              Exit
            </button>
          </div>
        </div>

        {/* Progress bar */}
        <div style={{ marginTop: 12 }}>
          <ProgressBar
            value={progressPct}
            height={4}
            label={
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                <span style={{ color: "var(--slate-400)", fontSize: 11 }}>
                  {completedLevels}/{levels.length} levels completed
                </span>
                <span style={{ color: "var(--gold-600)", fontSize: 11 }}>
                  {Math.round(progressPct)}%
                </span>
              </div>
            }
          />
        </div>
      </div>

      {/* Title */}
      <div style={{ padding: "22px 18px 14px", textAlign: "center" }}>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--cream-200)",
            fontSize: 18,
            margin: "0 0 6px",
            letterSpacing: 1,
          }}
        >
          Choose Your Level
        </h2>
        <p style={{ color: "var(--slate-400)", fontSize: 13, margin: 0 }}>
          Score 60/100 to qualify · Earn up to 3 stars per level
        </p>
      </div>

      {/* Level cards */}
      <div
        className="screen-content"
        style={{ padding: "0 16px 32px" }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {levels.map((levelData, index) => {
            const levelKey = `${userType}_level_${levelData.level}`;
            const progress = getLevelProgress(user, levelKey);
            const unlocked = isLevelUnlocked(user, userType, levelData.level);
            const stars = progress?.stars || 0;
            const score = progress?.score || 0;
            const isShaking = shakeLevel === levelData.level;

            return (
              <div
                key={levelKey}
                onClick={() => handleLevelClick(levelData)}
                className="animate-fadeInUp"
                style={{
                  animationDelay: `${index * 80}ms`,
                  background: unlocked ? "var(--navy-600)" : "var(--navy-700)",
                  border: unlocked
                    ? stars > 0
                      ? "1px solid rgba(201,162,39,0.5)"
                      : "1px solid var(--navy-400)"
                    : "1px solid var(--navy-500)",
                  borderRadius: 16,
                  padding: 18,
                  cursor: unlocked ? "pointer" : "not-allowed",
                  opacity: unlocked ? 1 : 0.55,
                  position: "relative",
                  overflow: "hidden",
                  transition: "all 0.2s",
                  animation: isShaking
                    ? "lockShake 0.4s ease-in-out, fadeInUp 0.5s cubic-bezier(0.4,0,0.2,1) both"
                    : `fadeInUp 0.5s ${index * 80}ms cubic-bezier(0.4,0,0.2,1) both`,
                }}
              >
                {/* Top gold line for unlocked levels */}
                {unlocked && stars > 0 && (
                  <div
                    style={{
                      position: "absolute",
                      top: 0, left: 0, right: 0,
                      height: 2,
                      background: "var(--gradient-gold)",
                    }}
                  />
                )}

                <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                  {/* Level icon */}
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 13,
                      background: unlocked
                        ? stars === 3
                          ? "rgba(201,162,39,0.2)"
                          : "rgba(201,162,39,0.1)"
                        : "rgba(30,40,60,0.5)",
                      border: unlocked ? "1px solid rgba(201,162,39,0.3)" : "1px solid var(--navy-400)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 24,
                      flexShrink: 0,
                    }}
                  >
                    {!unlocked ? "🔒" : stars === 3 ? "🏆" : levelData.icon || "📜"}
                  </div>

                  {/* Content */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
                      <div>
                        <p
                          style={{
                            color: "var(--gold-500)",
                            fontFamily: "var(--font-display)",
                            fontSize: 10,
                            margin: "0 0 3px",
                            letterSpacing: 1.5,
                          }}
                        >
                          LEVEL {levelData.level}
                        </p>
                        <p
                          style={{
                            color: "var(--cream-200)",
                            fontSize: 16,
                            fontWeight: 600,
                            margin: "0 0 3px",
                          }}
                        >
                          {levelData.topic}
                        </p>
                        <p style={{ color: "var(--slate-400)", fontSize: 12, margin: 0 }}>
                          {levelData.description}
                        </p>
                      </div>
                      {/* Stars */}
                      <div style={{ flexShrink: 0, textAlign: "right" }}>
                        <StarRating count={stars} size={18} />
                        {score > 0 && (
                          <p
                            style={{
                              color: "var(--slate-400)",
                              fontSize: 11,
                              margin: "4px 0 0",
                              textAlign: "right",
                            }}
                          >
                            Best: {score}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Footer row */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        marginTop: 10,
                      }}
                    >
                      <span
                        className="badge badge-gold"
                        style={{ fontSize: 10 }}
                      >
                        {userType === "citizen" ? "MCQ" : "THEORY"}
                      </span>
                      <span style={{ color: "var(--slate-500)", fontSize: 11 }}>
                        5 Questions
                      </span>
                      {!unlocked && (
                        <span
                          style={{
                            marginLeft: "auto",
                            color: "var(--slate-500)",
                            fontSize: 11,
                          }}
                        >
                          Complete Level {levelData.level - 1} to unlock
                        </span>
                      )}
                      {unlocked && stars > 0 && (
                        <span
                          style={{
                            marginLeft: "auto",
                            color: "var(--slate-400)",
                            fontSize: 11,
                          }}
                        >
                          Re-practice ↺
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Achievement section */}
        {totalStars >= maxStars && maxStars > 0 && (
          <div
            style={{
              marginTop: 24,
              background: "rgba(201,162,39,0.08)",
              border: "1px solid rgba(201,162,39,0.3)",
              borderRadius: 14,
              padding: 20,
              textAlign: "center",
              animation: "goldGlow 3s ease-in-out infinite",
            }}
          >
            <div style={{ fontSize: 40, marginBottom: 8 }}>🏛️</div>
            <p
              style={{
                color: "var(--gold-400)",
                fontFamily: "var(--font-display)",
                fontSize: 16,
                margin: "0 0 4px",
              }}
            >
              Constitution Master!
            </p>
            <p style={{ color: "var(--slate-300)", fontSize: 13, margin: 0 }}>
              You have completed all levels with perfect stars.
            </p>
          </div>
        )}

        {/* Info card */}
        <GoldDivider margin="24px 0 18px" />
        <div style={{ padding: "0 2px" }}>
          <p
            style={{
              color: "var(--slate-400)",
              fontSize: 12,
              textAlign: "center",
              lineHeight: 1.7,
              margin: 0,
            }}
          >
            ⭐ 60–74 pts · ⭐⭐ 75–89 pts · ⭐⭐⭐ 90–100 pts
            <br />
            You can re-practice any completed level anytime.
          </p>
        </div>
      </div>
    </div>
  );
}
