import React, { useState, useRef, useCallback, useEffect } from "react";
import TopBar from "../components/TopBar";
import ProgressBar from "../components/ProgressBar";
import ResultPage from "./ResultPage";
import { useSpeech } from "../hooks/useSpeech";
import { useSpeechSynth } from "../hooks/useSpeechSynth";
import { calculateSimilarity } from "../utils/similarity";

export default function TheoryGamePage({ levelData, userType, onComplete, onBack }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [scoreResult, setScoreResult] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [speechError, setSpeechError] = useState("");
  const [expandModel, setExpandModel] = useState(false);
  const textareaRef = useRef(null);

  const questions = levelData.questions;
  const question = questions[currentQ];
  const totalQ = questions.length;
  const progressPct = (currentQ / totalQ) * 100;
  const wordCount = userAnswer.trim().split(/\s+/).filter(Boolean).length;
  
  const { speak, stop: stopAudio } = useSpeechSynth();

  const { isListening, interimText, isSupported, start: startSpeech, stop: stopSpeech } =
    useSpeech({
      onTranscript: (final, interim) => {
        setUserAnswer(final);
      },
      onError: (msg) => {
        setSpeechError(msg);
        setTimeout(() => setSpeechError(""), 4000);
      },
    });

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [userAnswer]);

  // Append interim speech to textarea
  const displayText = isListening && interimText
    ? userAnswer + (userAnswer ? " " : "") + interimText
    : userAnswer;

  const handleConfirm = useCallback(() => {
    if (userAnswer.trim().length < 10 || confirmed) return;
    if (isListening) stopSpeech();

    const result = calculateSimilarity(userAnswer, question.answer, question.keywords);
    setScoreResult(result);
    setConfirmed(true);

    setAnswers((prev) => [
      ...prev,
      {
        questionId: question.id,
        question: question.question,
        userAnswer,
        modelAnswer: question.answer,
        keywords: question.keywords,
        similarity: result.score,
        keywordsFound: result.keywordsFound,
      },
    ]);
  }, [userAnswer, confirmed, isListening, stopSpeech, question]);

  const handleNext = useCallback(() => {
    stopAudio();
    setIsTransitioning(true);
    setTimeout(() => {
      if (currentQ < totalQ - 1) {
        setCurrentQ((c) => c + 1);
        setUserAnswer("");
        setConfirmed(false);
        setScoreResult(null);
        setExpandModel(false);
        setIsTransitioning(false);
      } else {
        setShowResult(true);
        setIsTransitioning(false);
      }
    }, 220);
  }, [currentQ, totalQ]);

  const handleRetry = useCallback(() => {
    setCurrentQ(0);
    setUserAnswer("");
    setConfirmed(false);
    setScoreResult(null);
    setAnswers([]);
    setShowResult(false);
  }, []);

  if (showResult) {
    const avgSimilarity = Math.round(
      answers.reduce((sum, a) => sum + a.similarity, 0) / answers.length
    );
    return (
      <ResultPage
        score={avgSimilarity}
        answers={answers}
        levelData={levelData}
        gameType="theory"
        onComplete={onComplete}
        onRetry={handleRetry}
        onBack={onBack}
      />
    );
  }

  const ansLen = userAnswer.trim().length;
  const canConfirm = ansLen >= 10 && !confirmed;

  return (
    <div
      className="screen"
      style={{ background: "var(--navy-800)" }}
    >
      <TopBar
        onBack={onBack}
        title={`Level ${levelData.level} · ${levelData.topic}`}
        subtitle={`${currentQ + 1}/${totalQ}`}
        progressValue={progressPct}
      />

      <div
        className="screen-content"
        style={{
          padding: 18,
          display: "flex",
          flexDirection: "column",
          gap: 16,
          opacity: isTransitioning ? 0 : 1,
          transform: isTransitioning ? "translateY(8px)" : "translateY(0)",
          transition: "all 0.22s ease",
        }}
      >
        {/* Q counter */}
        <div style={{ display: "flex", gap: 6 }}>
          {questions.map((_, i) => {
            const ans = answers[i];
            const bg =
              i < currentQ
                ? ans?.similarity >= 60
                  ? "var(--green-mid)"
                  : "var(--red-mid)"
                : i === currentQ
                ? "var(--gold-500)"
                : "var(--navy-400)";
            return (
              <div key={i} style={{ flex: 1, height: 4, borderRadius: 2, background: bg, transition: "background 0.3s" }} />
            );
          })}
        </div>

        {/* Question card */}
        <div className="card-gold animate-fadeIn" style={{ padding: 20 }}>
          <p
            style={{
              color: "var(--gold-600)",
              fontFamily: "var(--font-display)",
              fontSize: 10,
              margin: "0 0 10px",
              letterSpacing: 2,
            }}
          >
            QUESTION {currentQ + 1}
          </p>
          <div style={{ display: "flex", gap: 10, alignItems: "flex-start", justifyContent: "space-between" }}>
            <p style={{ color: "var(--cream-200)", fontSize: 15, lineHeight: 1.7, margin: 0 }}>
              {question.question}
            </p>
            <button
              onClick={() => speak(question.question)}
              title="Read Aloud"
              style={{
                background: "transparent", border: "none", fontSize: 20, cursor: "pointer", padding: "2px", opacity: 0.8, transition: "opacity 0.2s"
              }}
            >
              🔊
            </button>
          </div>
          <div style={{ marginTop: 12, display: "flex", flexWrap: "wrap", gap: 5 }}>
            <span className="badge badge-gold" style={{ fontSize: 10 }}>Write Your Answer</span>
            {isSupported && <span className="badge badge-blue" style={{ fontSize: 10 }}>🎤 Speech-to-Text Available</span>}
          </div>
        </div>

        {/* Answer textarea */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <label
              style={{
                color: "var(--slate-300)",
                fontFamily: "var(--font-display)",
                fontSize: 10,
                letterSpacing: 1.5,
              }}
            >
              YOUR ANSWER
            </label>
            <span
              style={{
                color: wordCount < 20 ? "var(--red-light)" : "var(--green-light)",
                fontSize: 11,
              }}
            >
              {wordCount} words {wordCount < 20 ? "· write more" : "✓"}
            </span>
          </div>

          <div style={{ position: "relative" }}>
            <textarea
              ref={textareaRef}
              value={displayText}
              onChange={(e) => !confirmed && setUserAnswer(e.target.value)}
              disabled={confirmed}
              placeholder={
                isListening
                  ? "🎤 Listening... speak your answer..."
                  : `Write your answer here.\n\nInclude: key legal principles, relevant Articles/Sections, landmark case names, and your analysis.\n\nExample: "In the case of XYZ v. State..., Article 21 was interpreted to mean..."`
              }
              rows={6}
              style={{
                width: "100%",
                background: confirmed ? "var(--navy-700)" : "var(--navy-500)",
                border: `1px solid ${
                  confirmed
                    ? scoreResult?.score >= 60
                      ? "rgba(40,167,69,0.5)"
                      : "rgba(220,53,69,0.4)"
                    : isListening
                    ? "rgba(220,53,69,0.5)"
                    : "var(--slate-700)"
                }`,
                borderRadius: 12,
                padding: 14,
                color: isListening && interimText ? "var(--slate-200)" : "var(--cream-200)",
                fontSize: 14,
                lineHeight: 1.75,
                resize: "vertical",
                outline: "none",
                fontFamily: "var(--font-body)",
                boxSizing: "border-box",
                transition: "border-color 0.2s",
                minHeight: 140,
                boxShadow: isListening ? "0 0 0 3px rgba(220,53,69,0.15)" : "none",
              }}
            />
            {/* Mic indicator */}
            {isListening && (
              <div
                style={{
                  position: "absolute",
                  bottom: 10,
                  right: 12,
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "var(--red-mid)",
                  animation: "micPulse 1s ease-in-out infinite",
                }}
              />
            )}
          </div>

          {/* Speech controls & error */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
            <div>
              {speechError && (
                <p style={{ color: "var(--red-light)", fontSize: 12, margin: 0 }}>⚠ {speechError}</p>
              )}
            </div>
            {isSupported && !confirmed && (
              <button
                onClick={isListening ? stopSpeech : startSpeech}
                style={{
                  background: isListening ? "rgba(220,53,69,0.15)" : "rgba(201,162,39,0.1)",
                  border: `1px solid ${isListening ? "var(--red-mid)" : "rgba(201,162,39,0.4)"}`,
                  color: isListening ? "var(--red-light)" : "var(--gold-500)",
                  padding: "8px 16px",
                  borderRadius: 8,
                  cursor: "pointer",
                  fontSize: 13,
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  transition: "all 0.2s",
                  fontFamily: "var(--font-body)",
                }}
              >
                {isListening ? (
                  <><span style={{ animation: "micPulse 1s ease-in-out infinite", display: "inline-block" }}>🔴</span> Stop Recording</>
                ) : (
                  <>🎤 Speak Answer</>
                )}
              </button>
            )}
            {!isSupported && (
              <p style={{ color: "var(--slate-500)", fontSize: 11, margin: 0 }}>
                Speech-to-text requires Chrome or Edge
              </p>
            )}
          </div>
        </div>

        {/* Score feedback after confirm */}
        {confirmed && scoreResult && (
          <div
            className="animate-slideUp"
            style={{
              background:
                scoreResult.score >= 60
                  ? "rgba(40,167,69,0.07)"
                  : "rgba(220,53,69,0.07)",
              border: `1px solid ${
                scoreResult.score >= 60
                  ? "rgba(40,167,69,0.3)"
                  : "rgba(220,53,69,0.3)"
              }`,
              borderRadius: 14,
              padding: 16,
            }}
          >
            {/* Score header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <div>
                <p style={{ color: "var(--slate-300)", fontSize: 12, margin: "0 0 2px" }}>
                  Answer Match Score
                </p>
                <p style={{ color: "var(--slate-400)", fontSize: 11, margin: 0 }}>
                  {scoreResult.keywordsFound.length}/{question.keywords.length} key concepts covered
                </p>
              </div>
              <div style={{ textAlign: "right" }}>
                <p
                  style={{
                    color: scoreResult.score >= 60 ? "var(--green-light)" : "var(--red-light)",
                    fontFamily: "var(--font-display)",
                    fontSize: 28,
                    fontWeight: 700,
                    margin: 0,
                  }}
                >
                  {scoreResult.score}%
                </p>
              </div>
            </div>

            <ProgressBar
              value={scoreResult.score}
              height={6}
              color={
                scoreResult.score >= 60
                  ? "linear-gradient(90deg, var(--green-mid), var(--green-light))"
                  : "linear-gradient(90deg, var(--red-mid), var(--red-light))"
              }
            />

            {/* Keywords found */}
            {scoreResult.keywordsFound.length > 0 && (
              <div style={{ marginTop: 12 }}>
                <p style={{ color: "var(--slate-400)", fontSize: 11, margin: "0 0 6px" }}>
                  ✅ Keywords you included:
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                  {scoreResult.keywordsFound.slice(0, 8).map((kw) => (
                    <span key={kw} className="badge badge-green" style={{ fontSize: 10 }}>
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Model answer toggle */}
            <div style={{ marginTop: 14 }}>
              <button
                onClick={() => setExpandModel(!expandModel)}
                style={{
                  background: "transparent",
                  border: "1px solid rgba(201,162,39,0.25)",
                  color: "var(--gold-500)",
                  padding: "7px 14px",
                  borderRadius: 8,
                  cursor: "pointer",
                  fontSize: 12,
                  fontFamily: "var(--font-body)",
                  transition: "all 0.2s",
                  width: "100%",
                }}
              >
                {expandModel ? "▲ Hide Model Answer" : "▼ Show Model Answer"}
              </button>

              {expandModel && (
                <div
                  className="animate-fadeIn"
                  style={{
                    marginTop: 12,
                    background: "rgba(201,162,39,0.05)",
                    border: "1px solid rgba(201,162,39,0.15)",
                    borderRadius: 10,
                    padding: 14,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <p
                      style={{
                        color: "var(--gold-600)",
                        fontFamily: "var(--font-display)",
                        fontSize: 10,
                        letterSpacing: 2,
                        margin: 0,
                      }}
                    >
                      MODEL ANSWER
                    </p>
                    <button
                      onClick={() => speak(question.answer)}
                      style={{
                        background: "transparent", border: "none", fontSize: 16, cursor: "pointer", opacity: 0.8
                      }}
                      title="Read Model Answer"
                    >
                      🔊
                    </button>
                  </div>
                  <p style={{ color: "var(--slate-200)", fontSize: 13, lineHeight: 1.75, margin: "0 0 10px" }}>
                    {question.answer}
                  </p>
                  <p style={{ color: "var(--slate-400)", fontSize: 11, margin: 0 }}>
                    Key concepts: {question.keywords.slice(0, 6).join(" · ")}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Spacer */}
        <div style={{ height: 20 }} />
      </div>

      {/* Bottom action */}
      <div
        className="safe-bottom"
        style={{ padding: "12px 18px 20px", borderTop: "1px solid var(--navy-500)" }}
      >
        {!confirmed ? (
          <button
            onClick={handleConfirm}
            disabled={!canConfirm}
            className="btn-primary"
          >
            SUBMIT ANSWER
          </button>
        ) : (
          <button onClick={handleNext} className="btn-primary">
            {currentQ < totalQ - 1 ? "NEXT QUESTION →" : "VIEW RESULTS"}
          </button>
        )}
      </div>
    </div>
  );
}
