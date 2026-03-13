import React from "react";
import TopBar from "../components/TopBar";
import ProgressBar from "../components/ProgressBar";
import GoldDivider from "../components/GoldDivider";
import { QUESTIONS } from "../data/questions";
import { useLanguage } from "../hooks/useLanguage";

export default function DashboardPage({ user, onBack }) {
  const { t } = useLanguage();
  const userType = user.userType;
  const levels = QUESTIONS[userType] || [];

  // Gamification stats
  const totalStars = user.totalStars || 0;
  const maxStars = levels.length * 3;
  const rank =
    totalStars === maxStars && maxStars > 0
      ? "Constitutional Scholar 🏛️"
      : totalStars >= maxStars * 0.7
      ? "Legal Eagle 🦅"
      : totalStars >= maxStars * 0.4
      ? "Law Apprentice 📚"
      : "Citizen Novice 🚶";

  const streak = user.streak || 1;

  // Calculate stats by topic area
  const categoryStats = levels.map((lvl) => {
    const levelKey = `${userType}_level_${lvl.level}`;
    const pts = user?.progress?.[levelKey]?.score || 0;
    return {
      topic: lvl.topic,
      score: pts,
    };
  });

  return (
    <div className="screen" style={{ background: "var(--navy-800)" }}>
      <TopBar
        onBack={onBack}
        title={t("dashboard")}
        subtitle={`${user.username} · ${t(userType).toUpperCase()}`}
      />

      <div className="screen-content" style={{ padding: "20px 18px 40px" }}>
        {/* Profile Card */}
        <div
          className="card-gold animate-fadeInUp"
          style={{
            padding: 24,
            textAlign: "center",
            background: "linear-gradient(145deg, var(--navy-600) 0%, var(--navy-700) 100%)",
            border: "1px solid rgba(201,162,39,0.4)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0, left: 0, right: 0,
              height: 4,
              background: "var(--gradient-gold)",
            }}
          />
          <div style={{ fontSize: 50, marginBottom: 10 }}>{userType === "citizen" ? "👤" : userType === "lawStudent" ? "🎓" : "⚖️"}</div>
          <h2 style={{ color: "var(--cream-200)", fontSize: 22, margin: "0 0 4px" }}>
            {user.username}
          </h2>
          <p style={{ color: "var(--gold-500)", fontFamily: "var(--font-display)", fontSize: 13, letterSpacing: 1, margin: "0 0 16px" }}>
            {rank}
          </p>
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div style={{ background: "rgba(0,0,0,0.2)", borderRadius: 12, padding: "12px 0" }}>
              <p style={{ color: "var(--slate-400)", fontSize: 11, margin: "0 0 4px", fontFamily: "var(--font-display)" }}>{t("totalStars")}</p>
              <p style={{ color: "var(--gold-500)", fontSize: 24, fontWeight: 700, margin: 0, fontFamily: "var(--font-display)" }}>⭐ {totalStars}</p>
            </div>
            <div style={{ background: "rgba(0,0,0,0.2)", borderRadius: 12, padding: "12px 0" }}>
              <p style={{ color: "var(--slate-400)", fontSize: 11, margin: "0 0 4px", fontFamily: "var(--font-display)" }}>{t("dailyStreak")}</p>
              <p style={{ color: "var(--orange-dark)", fontSize: 24, fontWeight: 700, margin: 0, fontFamily: "var(--font-display)" }}>🔥 {streak}</p>
            </div>
          </div>
        </div>

        <GoldDivider margin="24px 0" />

        {/* Analytics Section */}
        <h3 style={{ color: "var(--cream-200)", fontFamily: "var(--font-display)", fontSize: 16, letterSpacing: 1, margin: "0 0 16px" }}>
          PERFORMANCE BY MODULE
        </h3>
        
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {categoryStats.map((stat, i) => (
            <div
              key={i}
              className="animate-fadeInUp"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ color: "var(--slate-300)", fontSize: 13 }}>{stat.topic}</span>
                <span style={{ color: stat.score >= 60 ? "var(--green-light)" : "var(--slate-400)", fontSize: 12, fontWeight: 600 }}>
                  {stat.score > 0 ? `${stat.score}%` : "Not attempted"}
                </span>
              </div>
              <ProgressBar
                value={stat.score}
                height={6}
                color={
                  stat.score >= 60
                    ? "linear-gradient(90deg, var(--green-mid), var(--green-light))"
                    : stat.score > 0
                    ? "linear-gradient(90deg, var(--red-mid), var(--red-light))"
                    : "var(--navy-500)"
                }
              />
            </div>
          ))}
        </div>

        <GoldDivider margin="24px 0" />

        {/* Gamification / Badges */}
        <h3 style={{ color: "var(--cream-200)", fontFamily: "var(--font-display)", fontSize: 16, letterSpacing: 1, margin: "0 0 16px" }}>
          {t("badges")}
        </h3>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {/* Badge 1 */}
          <div style={{ background: "var(--navy-600)", borderRadius: 14, padding: 16, textAlign: "center", border: streak >= 3 ? "1px solid var(--orange-dark)" : "1px solid var(--navy-500)", opacity: streak >= 3 ? 1 : 0.5 }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>🔥</div>
            <p style={{ color: "var(--cream-200)", fontSize: 12, fontWeight: 600, margin: "0 0 4px" }}>Hot Streak</p>
            <p style={{ color: "var(--slate-400)", fontSize: 10, margin: 0 }}>Play for 3 consecutive days</p>
          </div>
          
          {/* Badge 2 */}
          <div style={{ background: "var(--navy-600)", borderRadius: 14, padding: 16, textAlign: "center", border: totalStars >= 5 ? "1px solid var(--gold-500)" : "1px solid var(--navy-500)", opacity: totalStars >= 5 ? 1 : 0.5 }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>⭐</div>
            <p style={{ color: "var(--cream-200)", fontSize: 12, fontWeight: 600, margin: "0 0 4px" }}>Rising Star</p>
            <p style={{ color: "var(--slate-400)", fontSize: 10, margin: 0 }}>Earn 5 total stars</p>
          </div>
          
          {/* Badge 3 */}
          <div style={{ background: "var(--navy-600)", borderRadius: 14, padding: 16, textAlign: "center", border: totalStars === maxStars && maxStars > 0 ? "1px solid rgba(201,162,39,0.8)" : "1px solid var(--navy-500)", opacity: totalStars === maxStars && maxStars > 0 ? 1 : 0.5 }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>🏛️</div>
            <p style={{ color: "var(--cream-200)", fontSize: 12, fontWeight: 600, margin: "0 0 4px" }}>Mastery</p>
            <p style={{ color: "var(--slate-400)", fontSize: 10, margin: 0 }}>Perfect score on all levels</p>
          </div>
        </div>

        <GoldDivider margin="24px 0" />

        {/* Leaderboard (Mocked Data for Phase 1) */}
        <h3 style={{ color: "var(--cream-200)", fontFamily: "var(--font-display)", fontSize: 16, letterSpacing: 1, margin: "0 0 16px" }}>
          {t("leaderboard")} · {t(userType).toUpperCase()}
        </h3>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {[
            { name: "Priya Law", rank: 1, stars: maxStars > 0 ? maxStars : 15, isCurrentUser: false },
            { name: "Arjun Verma", rank: 2, stars: maxStars > 0 ? maxStars - 1 : 14, isCurrentUser: false },
            { name: "Kavya Singh", rank: 3, stars: maxStars > 0 ? maxStars - 2 : 13, isCurrentUser: false },
            { name: user.username, rank: "-", stars: totalStars, isCurrentUser: true }
          ].sort((a, b) => b.stars - a.stars).map((player, idx) => (
            <div
              key={idx}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                background: player.isCurrentUser ? "rgba(201,162,39,0.1)" : "var(--navy-600)",
                border: player.isCurrentUser ? "1px solid var(--gold-500)" : "1px solid var(--navy-500)",
                borderRadius: 12,
                padding: "12px 16px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ 
                  color: idx === 0 ? "var(--gold-500)" : idx === 1 ? "#C0C0C0" : idx === 2 ? "#CD7F32" : "var(--slate-400)",
                  fontFamily: "var(--font-display)", 
                  fontSize: 14,
                  fontWeight: 700,
                  width: 20
                }}>
                  #{idx + 1}
                </div>
                <div style={{ color: player.isCurrentUser ? "var(--cream-200)" : "var(--slate-300)", fontSize: 14, fontWeight: player.isCurrentUser ? 600 : 400 }}>
                  {player.name} {player.isCurrentUser && "(You)"}
                </div>
              </div>
              <div style={{ color: "var(--gold-500)", fontSize: 13, fontWeight: 600, fontFamily: "var(--font-display)" }}>
                ⭐ {player.stars}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
