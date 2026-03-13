import React, { useState, useCallback } from "react";
import TopBar from "../components/TopBar";
import ProgressBar from "../components/ProgressBar";
import ResultPage from "./ResultPage";
import { useSpeechSynth } from "../hooks/useSpeechSynth";

const OPTION_LABELS = ["A", "B", "C", "D", "E"];

export default function MCQGamePage({ levelData, onComplete, onBack }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const { speak, stop } = useSpeechSynth();

  const questions = levelData.questions;
  const question = questions[currentQ];
  const totalQ = questions.length;
  const progressPct = (currentQ / totalQ) * 100;

  const handleSelect = useCallback((idx) => {
    if (!confirmed && !isTransitioning) setSelected(idx);
  }, [confirmed, isTransitioning]);

  const handleConfirm = useCallback(() => {
    if (selected === null || confirmed) return;
    const isCorrect = selected === question.answer;
    const newAnswers = [
      ...answers,
      {
        questionId: question.id,
        selected,
        isCorrect,
        question: question.question,
        correctAnswer: question.answer,
        correctLabel: question.options[question.answer],
        explanation: question.explanation,
      },
    ];
    setAnswers(newAnswers);
    setConfirmed(true);
  }, [selected, confirmed, question, answers]);

  const handleNext = useCallback(() => {
    stop();
    setIsTransitioning(true);
    setTimeout(() => {
      if (currentQ < totalQ - 1) {
        setCurrentQ(currentQ + 1);
        setSelected(null);
        setConfirmed(false);
        setIsTransitioning(false);
      } else {
        setShowResult(true);
        setIsTransitioning(false);
      }
    }, 220);
  }, [currentQ, totalQ]);

  const handleRetry = useCallback(() => {
    setCurrentQ(0);
    setSelected(null);
    setConfirmed(false);
    setAnswers([]);
    setShowResult(false);
  }, []);

  if (showResult) {
    const correct = answers.filter((a) => a.isCorrect).length;
    const score = correct * 20; // 5 questions × 20 pts each
    return (
      <ResultPage
        score={score}
        answers={answers}
        levelData={levelData}
        gameType="mcq"
        onComplete={onComplete}
        onRetry={handleRetry}
        onBack={onBack}
      />
    );
  }

  // Determine option state colors
  function getOptionStyle(idx) {
    if (!confirmed) {
      const isSelected = idx === selected;
      return {
        bg: isSelected ? "rgba(201,162,39,0.12)" : "var(--navy-500)",
        border: isSelected ? "var(--gold-500)" : "var(--slate-700)",
        color: isSelected ? "var(--cream-200)" : "var(--slate-100)",
        labelBg: isSelected ? "var(--gold-500)" : "var(--navy-400)",
        labelColor: isSelected ? "var(--navy-800)" : "var(--slate-300)",
      };
    }
    if (idx === question.answer) {
      return {
        bg: "rgba(40,167,69,0.12)",
        border: "var(--green-mid)",
        color: "var(--green-light)",
        labelBg: "var(--green-mid)",
        labelColor: "#fff",
      };
    }
    if (idx === selected && idx !== question.answer) {
      return {
        bg: "rgba(220,53,69,0.12)",
        border: "var(--red-mid)",
        color: "var(--red-light)",
        labelBg: "var(--red-mid)",
        labelColor: "#fff",
      };
    }
    return {
      bg: "var(--navy-500)",
      border: "var(--navy-400)",
      color: "var(--slate-400)",
      labelBg: "var(--navy-400)",
      labelColor: "var(--slate-500)",
    };
  }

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
        {/* Question counter badges */}
        <div style={{ display: "flex", gap: 6 }}>
          {questions.map((_, i) => {
            const ans = answers[i];
            let bg =
              i < currentQ
                ? ans?.isCorrect
                  ? "var(--green-mid)"
                  : "var(--red-mid)"
                : i === currentQ
                  ? "var(--gold-500)"
                  : "var(--navy-400)";
            return (
              <div
                key={i}
                style={{
                  width: 28,
                  height: 4,
                  borderRadius: 2,
                  background: bg,
                  transition: "background 0.3s",
                }}
              />
            );
          })}
        </div>

        {/* Question card */}
        <div
          className="card-gold animate-fadeIn"
          style={{ padding: 22 }}
        >
          <p
            style={{
              color: "var(--gold-600)",
              fontFamily: "var(--font-display)",
              fontSize: 10,
              margin: "0 0 10px",
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            Question {currentQ + 1}
          </p>
          <div style={{ display: "flex", gap: 10, alignItems: "flex-start", justifyContent: "space-between" }}>
            <p
              style={{
                color: "var(--cream-200)",
                fontSize: 17,
                lineHeight: 1.65,
                margin: 0,
              }}
            >
              {question.question}
            </p>
            <button
              onClick={() => speak(question.question)}
              title="Read Aloud"
              style={{
                background: "transparent",
                border: "none",
                fontSize: 20,
                cursor: "pointer",
                padding: "2px",
                opacity: 0.8,
                transition: "opacity 0.2s"
              }}
            >
              🔊
            </button>
          </div>
        </div>

        {/* Options */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {question.options.map((opt, idx) => {
            const style = getOptionStyle(idx);
            const isCorrectAndConfirmed = confirmed && idx === question.answer;
            const isWrongSelected = confirmed && idx === selected && idx !== question.answer;

            return (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                disabled={confirmed}
                style={{
                  background: style.bg,
                  border: `1px solid ${style.border}`,
                  borderRadius: 12,
                  padding: "14px 16px",
                  cursor: confirmed ? "default" : "pointer",
                  textAlign: "left",
                  color: style.color,
                  fontSize: 15,
                  lineHeight: 1.5,
                  transition: "all 0.18s",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  fontFamily: "var(--font-body)",
                  transform:
                    isCorrectAndConfirmed
                      ? "scale(1.01)"
                      : "scale(1)",
                  boxShadow:
                    isCorrectAndConfirmed
                      ? "0 0 12px rgba(40,167,69,0.25)"
                      : "none",
                }}
              >
                <span
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    background: style.labelBg,
                    color: style.labelColor,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 12,
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    flexShrink: 0,
                    transition: "all 0.18s",
                  }}
                >
                  {isCorrectAndConfirmed ? "✓" : isWrongSelected ? "✗" : OPTION_LABELS[idx]}
                </span>
                {opt}
              </button>
            );
          })}
        </div>

        {/* Explanation box */}
        {confirmed && (
          <div
            className="animate-slideUp"
            style={{
              background: "rgba(201,162,39,0.07)",
              border: "1px solid rgba(201,162,39,0.25)",
              borderRadius: 12,
              padding: 16,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <p
                style={{
                  color: "var(--gold-500)",
                  fontFamily: "var(--font-display)",
                  fontSize: 10,
                  letterSpacing: 2,
                  margin: 0,
                }}
              >
                📚 EXPLANATION & CITATION
              </p>
              <button
                onClick={() => speak(question.explanation)}
                style={{
                  background: "transparent", border: "none", fontSize: 16, cursor: "pointer", opacity: 0.8
                }}
                title="Read Explanation"
              >
                🔊
              </button>
            </div>
            <p
              style={{
                color: "var(--slate-100)",
                fontSize: 14,
                lineHeight: 1.7,
                margin: 0,
              }}
            >
              {question.explanation}
            </p>
          </div>
        )}
      </div>

      {/* Bottom action */}
      <div
        className="safe-bottom"
        style={{ padding: "12px 18px 20px", borderTop: "1px solid var(--navy-500)" }}
      >
        {!confirmed ? (
          <button
            onClick={handleConfirm}
            disabled={selected === null}
            className="btn-primary"
          >
            CONFIRM ANSWER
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
