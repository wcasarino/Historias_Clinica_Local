import { useEffect, useRef, useState } from "react";
import swal from "sweetalert";

export default function useDictadoField({ getValue, setValue, lang = "es-AR" }) {
  const inputRef = useRef(null);
  const recognitionRef = useRef(null);
  const [listening, setListening] = useState(false);
  const getValueRef = useRef(getValue);
  const setValueRef = useRef(setValue);
  const langRef = useRef(lang);

  getValueRef.current = getValue;
  setValueRef.current = setValue;
  langRef.current = lang;

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.onend = null;
        recognitionRef.current.stop();
      }
    };
  }, []);

  const stop = () => {
    if (recognitionRef.current) {
      recognitionRef.current.onend = null;
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }
    setListening(false);
  };

  const start = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      swal("Dictado no disponible", "Tu navegador no soporta reconocimiento de voz.", "warning");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = langRef.current;
    recognition.continuous = true;
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      let transcript = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) transcript += event.results[i][0].transcript;
      }
      transcript = transcript.trim();
      if (!transcript) return;

      const input = inputRef.current;
      const current = input ? input.value : (getValueRef.current() ?? "");
      const startPos = input && typeof input.selectionStart === "number" ? input.selectionStart : current.length;
      const endPos = input && typeof input.selectionEnd === "number" ? input.selectionEnd : current.length;
      const before = current.slice(0, startPos);
      const after = current.slice(endPos);
      const needsSpaceBefore = before.length > 0 && !/\s$/.test(before);
      const insertion = (needsSpaceBefore ? " " : "") + transcript;
      const next = before + insertion + after;

      setValueRef.current(next);

      const pos = before.length + insertion.length;
      requestAnimationFrame(() => {
        if (input) {
          input.focus();
          input.setSelectionRange(pos, pos);
        }
      });
    };

    recognition.onerror = () => {
      recognitionRef.current = null;
      setListening(false);
    };
    recognition.onend = () => {
      recognitionRef.current = null;
      setListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
    setListening(true);
  };

  const toggle = () => {
    if (listening) stop();
    else start();
  };

  return { inputRef, listening, toggle, stop };
}