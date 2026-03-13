import React, { useState } from "react";
import GoldDivider from "../components/GoldDivider";
import { USER_TYPE_CONFIG } from "../data/questions";
import { useLanguage } from "../hooks/useLanguage";

export default function AuthPage({ onAuth }) {
  const { t, language, toggleLanguage } = useLanguage();
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [userType, setUserType] = useState("citizen");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPwd, setShowPwd] = useState(false);

  function handleSubmit() {
    setError("");
    if (!username.trim() || !password) {
      setError("Please fill in all fields.");
      return;
    }
    if (mode === "register" && password !== confirmPwd) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    // Simulate async delay for UX
    setTimeout(() => {
      const result = onAuth(mode, username.trim(), password, userType);
      if (!result.success) setError(result.error);
      setLoading(false);
    }, 350);
  }

  const handleKey = (e) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        minHeight: "100dvh",
        background: "var(--navy-800)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background decoration */}
      <div
        style={{
          position: "absolute",
          top: -80,
          left: "50%",
          transform: "translateX(-50%)",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(201,162,39,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -100,
          right: -80,
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(74,158,255,0.04) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        className="card-gold animate-fadeInUp"
        style={{
          width: "100%",
          maxWidth: 420,
          padding: "36px 32px",
          animation: "fadeInUp 0.6s cubic-bezier(0.4,0,0.2,1) both",
        }}
      >
        {/* Language Toggle */}
        <div style={{ position: "absolute", top: 16, right: 16 }}>
          <button
            onClick={toggleLanguage}
            style={{
              background: "rgba(201,162,39,0.1)",
              border: "1px solid rgba(201,162,39,0.3)",
              color: "var(--gold-500)",
              borderRadius: 12,
              padding: "4px 8px",
              cursor: "pointer",
              fontSize: 12,
              fontFamily: "var(--font-display)",
              fontWeight: 600
            }}
          >
            {language === "en" ? "A / अ" : "अ / A"}
          </button>
        </div>

        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div
            style={{
              fontSize: 52,
              marginBottom: 12,
              animation: "pulse 3s ease-in-out infinite",
              display: "inline-block",
            }}
          >
            ⚖️
          </div>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--gold-500)",
              fontSize: 30,
              fontWeight: 900,
              margin: "0 0 6px",
              letterSpacing: 3,
            }}
          >
            LEX QUEST
          </h1>
          <p
            style={{
              color: "var(--slate-300)",
              fontSize: 12,
              margin: 0,
              letterSpacing: 3,
              fontFamily: "var(--font-display)",
            }}
          >
            KNOW YOUR CONSTITUTION
          </p>
          <p style={{ color: "var(--slate-400)", fontSize: 13, margin: "8px 0 0" }}>
            {t("greeting")}
          </p>
        </div>

        <GoldDivider margin="0 0 24px" />

        {/* Mode tabs */}
        <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
          {[
            { key: "login", label: t("signIn") },
            { key: "register", label: t("register") },
          ].map(({ key, label }) => (
            <button
              key={key}
              onClick={() => { setMode(key); setError(""); }}
              style={{
                flex: 1,
                padding: "11px 0",
                background: mode === key ? "var(--gradient-gold)" : "transparent",
                color: mode === key ? "var(--navy-800)" : "var(--gold-500)",
                border: "1px solid var(--gold-500)",
                borderRadius: 8,
                cursor: "pointer",
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: 11,
                letterSpacing: 1.5,
                textTransform: "uppercase",
                transition: "all 0.2s",
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Form fields */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <label className="label">{t("username")}</label>
            <input
              className="input-field"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onKeyDown={handleKey}
              placeholder={t("username")}
              autoComplete="username"
              autoCapitalize="none"
            />
          </div>

          <div>
            <label className="label">{t("password")}</label>
            <div style={{ position: "relative" }}>
              <input
                className="input-field"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={handleKey}
                type={showPwd ? "text" : "password"}
                placeholder={t("password")}
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                style={{ paddingRight: 44 }}
              />
              <button
                onClick={() => setShowPwd(!showPwd)}
                style={{
                  position: "absolute",
                  right: 12,
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  color: "var(--slate-300)",
                  cursor: "pointer",
                  fontSize: 16,
                  padding: 2,
                }}
              >
                {showPwd ? "🙈" : "👁"}
              </button>
            </div>
          </div>

          {mode === "register" && (
            <>
              <div>
                <label className="label">Confirm {t("password")}</label>
                <input
                  className="input-field"
                  value={confirmPwd}
                  onChange={(e) => setConfirmPwd(e.target.value)}
                  onKeyDown={handleKey}
                  type={showPwd ? "text" : "password"}
                  placeholder={`Confirm ${t("password")}`}
                  autoComplete="new-password"
                />
              </div>

              <div>
                <label className="label">I am a</label>
                <div style={{ display: "flex", gap: 8 }}>
                  {Object.entries(USER_TYPE_CONFIG).map(([type, cfg]) => (
                    <button
                      key={type}
                      onClick={() => setUserType(type)}
                      style={{
                        flex: 1,
                        padding: "11px 6px",
                        background:
                          userType === type
                            ? "rgba(201,162,39,0.15)"
                            : "var(--navy-500)",
                        color:
                          userType === type
                            ? "var(--gold-500)"
                            : "var(--slate-300)",
                        border: `1px solid ${userType === type ? "var(--gold-500)" : "var(--slate-700)"}`,
                        borderRadius: 8,
                        cursor: "pointer",
                        fontSize: 11,
                        fontFamily: "var(--font-body)",
                        transition: "all 0.2s",
                        textAlign: "center",
                        lineHeight: 1.4,
                      }}
                    >
                      <div style={{ fontSize: 18, marginBottom: 2 }}>{cfg.icon}</div>
                      <div style={{ fontWeight: 600 }}>{t(type)}</div>
                    </button>
                  ))}
                </div>
                <p style={{ color: "var(--slate-400)", fontSize: 12, marginTop: 8 }}>
                  {t(`${userType}Desc`)}
                </p>
              </div>
            </>
          )}

          {/* External Social Auth */}
          {mode === "login" && (
            <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
              <button
                type="button"
                onClick={() => alert("Google Login is mocked for this phase.")}
                style={{
                  flex: 1,
                  padding: "10px",
                  background: "var(--navy-600)",
                  border: "1px solid var(--navy-500)",
                  borderRadius: 8,
                  color: "white",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  fontSize: 13,
                  transition: "background 0.2s"
                }}
              >
                <img src="https://www.google.com/favicon.ico" alt="G" width={16} /> Google
              </button>
              <button
                type="button"
                onClick={() => alert("Apple Login is mocked for this phase.")}
                style={{
                  flex: 1,
                  padding: "10px",
                  background: "var(--navy-600)",
                  border: "1px solid var(--navy-500)",
                  borderRadius: 8,
                  color: "white",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  fontSize: 13,
                  transition: "background 0.2s"
                }}
              >
                <span style={{ fontSize: 16 }}></span> Apple
              </button>
            </div>
          )}

          {/* Error */}
          {error && (
            <div
              style={{
                background: "rgba(220,53,69,0.12)",
                border: "1px solid rgba(220,53,69,0.3)",
                borderRadius: 8,
                padding: "10px 14px",
                color: "var(--red-light)",
                fontSize: 13,
                animation: "fadeIn 0.2s",
              }}
            >
              ⚠ {error}
            </div>
          )}

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="btn-primary"
            style={{ marginTop: 4 }}
          >
            {loading
              ? "..."
              : mode === "login"
              ? t("enterApp")
              : t("beginJourney")}
          </button>
        </div>

        <GoldDivider margin="24px 0 16px" />

        <p style={{ color: "var(--slate-500)", fontSize: 11, textAlign: "center", margin: 0 }}>
          🇮🇳 Constitution of India • Legal Awareness • All Levels
        </p>
      </div>
    </div>
  );
}
