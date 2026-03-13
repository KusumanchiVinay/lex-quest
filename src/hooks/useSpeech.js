import { useState, useRef, useCallback, useEffect } from "react";

/**
 * useSpeech — wraps the Web Speech API for speech-to-text
 * Supports: Chrome, Edge (desktop & mobile)
 * Falls back gracefully where not supported
 */
export function useSpeech({ onTranscript, onError } = {}) {
  const [isListening, setIsListening] = useState(false);
  const [interimText, setInterimText] = useState("");
  const [isSupported] = useState(() => {
    return typeof window !== "undefined" &&
      ("SpeechRecognition" in window || "webkitSpeechRecognition" in window);
  });

  const recognitionRef = useRef(null);
  const finalTranscriptRef = useRef("");

  const stop = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }
    setIsListening(false);
    setInterimText("");
    finalTranscriptRef.current = "";
  }, []);

  const start = useCallback(() => {
    if (!isSupported) {
      onError?.("Speech recognition not supported in this browser. Please use Chrome or Edge.");
      return;
    }
    if (isListening) {
      stop();
      return;
    }

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-IN";
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
      finalTranscriptRef.current = "";
    };

    recognition.onresult = (event) => {
      let interim = "";
      let final = finalTranscriptRef.current;

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) {
          final += result[0].transcript + " ";
        } else {
          interim += result[0].transcript;
        }
      }

      finalTranscriptRef.current = final;
      setInterimText(interim);
      onTranscript?.(final, interim);
    };

    recognition.onerror = (event) => {
      const errorMessages = {
        "no-speech": "No speech detected. Please try again.",
        "audio-capture": "Microphone not accessible. Please check permissions.",
        "not-allowed": "Microphone access denied. Please allow microphone in browser settings.",
        "network": "Network error during speech recognition.",
        aborted: null, // user-initiated, don't show error
      };
      const msg = errorMessages[event.error];
      if (msg !== null) {
        onError?.(msg || `Speech error: ${event.error}`);
      }
      stop();
    };

    recognition.onend = () => {
      setIsListening(false);
      setInterimText("");
    };

    recognition.start();
    recognitionRef.current = recognition;
  }, [isSupported, isListening, stop, onTranscript, onError]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  return { isListening, interimText, isSupported, start, stop };
}
