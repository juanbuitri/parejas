"use client";

import { useEffect, useRef, useState } from "react";

type Mode = "focus" | "break";

const DEFAULT_FOCUS_MIN = 25;
const DEFAULT_BREAK_MIN = 5;
const STORAGE_KEY = "focustimer_plus_cycles";

const QUOTES: string[] = [
  "Pequeños pasos, grandes resultados.",
  "Concéntrate en lo que puedes controlar ahora.",
  "Una tarea a la vez, una respiración a la vez.",
  "La constancia vence al talento cuando el talento no persiste.",
  "Enfócate en el proceso, no solo en el resultado.",
  "Haz que tu trabajo hoy te agrade mañana."
];

function secsFromMinutes(min: number) {
  return Math.max(1, Math.floor(min * 60));
}

function formatTime(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, "0");
  const s = Math.floor(totalSeconds % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
}

export default function FocusTimerPage() {
  const [focusMinutes, setFocusMinutes] = useState<number>(DEFAULT_FOCUS_MIN);
  const [breakMinutes, setBreakMinutes] = useState<number>(DEFAULT_BREAK_MIN);

  const [mode, setMode] = useState<Mode>("focus");
  const [secondsLeft, setSecondsLeft] = useState<number>(secsFromMinutes(DEFAULT_FOCUS_MIN));
  const [running, setRunning] = useState<boolean>(false);
  const [cyclesCompleted, setCyclesCompleted] = useState<number>(0);
  const [quote, setQuote] = useState<string>(
    QUOTES[Math.floor(Math.random() * QUOTES.length)]
  );

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // 🔹 Cargar ciclos guardados desde localStorage
  useEffect(() => {
    const storedCycles = localStorage.getItem(STORAGE_KEY);
    if (storedCycles) setCyclesCompleted(parseInt(storedCycles, 10));
  }, []);

  // 🔹 Guardar ciclos cuando cambian
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, cyclesCompleted.toString());
  }, [cyclesCompleted]);

  // 🔹 Control del temporizador
  useEffect(() => {
    if (!running) return;
    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          handleCycleEnd();
          return secsFromMinutes(mode === "focus" ? breakMinutes : focusMinutes);
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current!);
  }, [running, mode]);

  function handleCycleEnd() {
    const nextMode = mode === "focus" ? "break" : "focus";
    if (mode === "focus") setCyclesCompleted((prev) => prev + 1);
    setMode(nextMode);
    setQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)]);
  }

  function toggleStartPause() {
    setRunning((prev) => !prev);
  }

  function resetTimer() {
    setRunning(false);
    setMode("focus");
    setSecondsLeft(secsFromMinutes(focusMinutes));
  }

  function adjustFocus(delta: number) {
    setFocusMinutes((m) => Math.max(1, m + delta));
  }

  function adjustBreak(delta: number) {
    setBreakMinutes((m) => Math.max(1, m + delta));
  }

  const totalForMode = secsFromMinutes(mode === "focus" ? focusMinutes : breakMinutes);
  const progress = 1 - secondsLeft / totalForMode;

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-slate-50 p-6">
      <div className="max-w-md w-full bg-white shadow-xl rounded-2xl p-6">
        <h1 className="text-2xl font-bold text-center mb-2">FocusTimer+</h1>
        <p className="text-center text-sm text-gray-500 mb-6">
          Pomodoro simple — enfócate y descansa
        </p>

        <div className="flex flex-col items-center">
          <div
            className={`rounded-full p-4 ${
              mode === "focus" ? "bg-indigo-100" : "bg-green-100"
            }`}
          >
            <svg width="200" height="200" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="50" stroke="#eee" strokeWidth="10" fill="none" />
              <circle
                cx="60"
                cy="60"
                r="50"
                stroke={mode === "focus" ? "#4f46e5" : "#059669"}
                strokeWidth="10"
                fill="none"
                strokeDasharray={Math.PI * 2 * 50}
                strokeDashoffset={Math.PI * 2 * 50 * (1 - progress)}
                transform="rotate(-90 60 60)"
                strokeLinecap="round"
              />
              <text
                x="50%"
                y="50%"
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="14"
                fontWeight={700}
                fill="#111827"
              >
                {mode === "focus" ? "FOCO" : "DESCANSO"}
              </text>
            </svg>
          </div>

          <div className="text-4xl font-mono mt-4">{formatTime(secondsLeft)}</div>
          <p className="text-sm italic text-gray-600 mt-2 text-center">"{quote}"</p>

          <div className="flex gap-3 mt-4">
            <button
              onClick={toggleStartPause}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
            >
              {running ? "Pausar" : "Iniciar"}
            </button>
            <button
              onClick={resetTimer}
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300"
            >
              Reiniciar
            </button>
          </div>

          <div className="w-full grid grid-cols-2 gap-3 mt-6">
            <div className="border p-3 rounded-lg">
              <p className="text-xs text-gray-500 mb-1">Duración foco (min)</p>
              <div className="flex items-center justify-between">
                <button
                  onClick={() => adjustFocus(-1)}
                  className="px-2 py-1 bg-gray-100 rounded hover:bg-gray-200"
                >
                  -
                </button>
                <span className="font-semibold">{focusMinutes}</span>
                <button
                  onClick={() => adjustFocus(1)}
                  className="px-2 py-1 bg-gray-100 rounded hover:bg-gray-200"
                >
                  +
                </button>
              </div>
            </div>

            <div className="border p-3 rounded-lg">
              <p className="text-xs text-gray-500 mb-1">Descanso (min)</p>
              <div className="flex items-center justify-between">
                <button
                  onClick={() => adjustBreak(-1)}
                  className="px-2 py-1 bg-gray-100 rounded hover:bg-gray-200"
                >
                  -
                </button>
                <span className="font-semibold">{breakMinutes}</span>
                <button
                  onClick={() => adjustBreak(1)}
                  className="px-2 py-1 bg-gray-100 rounded hover:bg-gray-200"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 text-sm text-gray-600">
            <p>Ciclos completados: <strong>{cyclesCompleted}</strong></p>
            <button
              onClick={() => setCyclesCompleted(0)}
              className="mt-2 text-red-600 text-xs underline"
            >
              Resetear contador
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
