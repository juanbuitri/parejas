"use client";

import { useState } from "react";

type Mood = "feliz" | "triste" | "estresado" | "romántico" | "curioso";

type Book = {
  title: string;
  author: string;
  description: string;
};

const BOOK_RECOMMENDATIONS: Record<Mood, Book[]> = {
  feliz: [
    {
      title: "El Principito",
      author: "Antoine de Saint-Exupéry",
      description:
        "Una historia tierna que celebra la imaginación, la amistad y lo esencial de la vida.",
    },
    {
      title: "Comer, Rezar, Amar",
      author: "Elizabeth Gilbert",
      description:
        "Un viaje inspirador de autodescubrimiento, alegría y amor por la vida.",
    },
  ],
  triste: [
    {
      title: "Bajo la misma estrella",
      author: "John Green",
      description:
        "Una historia conmovedora sobre el amor, la pérdida y la belleza de la vida.",
    },
    {
      title: "El diario de Ana Frank",
      author: "Ana Frank",
      description:
        "Un testimonio humano que enseña esperanza incluso en tiempos difíciles.",
    },
  ],
  estresado: [
    {
      title: "El poder del ahora",
      author: "Eckhart Tolle",
      description:
        "Un recordatorio para vivir el presente y soltar las preocupaciones del pasado o futuro.",
    },
    {
      title: "Calma mental",
      author: "Dalai Lama",
      description:
        "Guía práctica para cultivar la serenidad a través de la meditación y la compasión.",
    },
  ],
  romántico: [
    {
      title: "Orgullo y prejuicio",
      author: "Jane Austen",
      description:
        "Una historia clásica de amor, orgullo y segundas oportunidades.",
    },
    {
      title: "Posdata: Te amo",
      author: "Cecelia Ahern",
      description:
        "Un relato emotivo sobre el amor eterno y aprender a seguir adelante.",
    },
  ],
  curioso: [
    {
      title: "Sapiens: De animales a dioses",
      author: "Yuval Noah Harari",
      description:
        "Una exploración fascinante de la historia y evolución de la humanidad.",
    },
    {
      title: "Cosmos",
      author: "Carl Sagan",
      description:
        "Un viaje por el universo que combina ciencia, filosofía y asombro.",
    },
  ],
};

export default function BookMoodPage() {
  const [mood, setMood] = useState<Mood | "">("");
  const [books, setBooks] = useState<Book[] | null>(null);

  const handleSelectMood = (selectedMood: Mood) => {
    setMood(selectedMood);
    setBooks(BOOK_RECOMMENDATIONS[selectedMood]);
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-amber-50 to-white p-6">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-6">
        <h1 className="text-2xl font-bold text-center mb-3 text-amber-700">
          📖 BookMood
        </h1>
        <p className="text-center text-sm text-gray-600 mb-6">
          Cuéntame cómo te sientes y te recomendaré un libro perfecto para ti.
        </p>

        {/* Selección de estado de ánimo */}
        <div className="flex flex-wrap gap-2 justify-center mb-6">
          {(["feliz", "triste", "estresado", "romántico", "curioso"] as Mood[]).map(
            (m) => (
              <button
                key={m}
                onClick={() => handleSelectMood(m)}
                className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all ${
                  mood === m
                    ? "bg-amber-600 text-white border-amber-600"
                    : "bg-white text-amber-700 border-amber-300 hover:bg-amber-100"
                }`}
              >
                {m.charAt(0).toUpperCase() + m.slice(1)}
              </button>
            )
          )}
        </div>

        {/* Recomendaciones */}
        {books ? (
          <div>
            <h2 className="text-lg font-semibold mb-4 text-gray-800 text-center">
              Libros recomendados para cuando estás {mood} 📚
            </h2>
            <ul className="space-y-4">
              {books.map((book, i) => (
                <li
                  key={i}
                  className="border rounded-xl p-4 bg-amber-50 hover:bg-amber-100 transition"
                >
                  <p className="font-bold text-amber-700">{book.title}</p>
                  <p className="text-sm text-gray-600 italic">
                    {book.author}
                  </p>
                  <p className="text-sm text-gray-700 mt-1">
                    {book.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="text-center text-sm text-gray-500">
            Selecciona un estado de ánimo para ver recomendaciones.
          </p>
        )}
      </div>
    </main>
  );
}
