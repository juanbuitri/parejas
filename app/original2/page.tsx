"use client";

import { useState, useEffect } from "react";

type Task = {
  id: string;
  petName: string;
  type: string;
  date: string;
  done: boolean;
};

const STORAGE_KEY = "petcaremate_tasks";

export default function PetCareMatePage() {
  const [petName, setPetName] = useState("");
  const [type, setType] = useState("vacuna");
  const [date, setDate] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);

  // 🔹 Cargar tareas desde localStorage al iniciar
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setTasks(JSON.parse(saved));
      } catch {
        console.error("Error al leer tareas guardadas");
      }
    }
  }, []);

  // 🔹 Guardar en localStorage cada vez que cambian
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  // 🔹 Agregar nueva tarea
  const handleAdd = () => {
    if (!petName.trim() || !date) {
      alert("Por favor, completa el nombre de la mascota y la fecha.");
      return;
    }

    const newTask: Task = {
      id: Date.now().toString(),
      petName: petName.trim(),
      type,
      date,
      done: false,
    };

    setTasks((prev) => [...prev, newTask]);
    setPetName("");
    setDate("");
  };

  // 🔹 Marcar tarea como completada
  const toggleDone = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  // 🔹 Eliminar tarea
  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  // 🔹 Calcular tareas próximas
  const today = new Date();
  const upcoming = tasks.filter((t) => new Date(t.date) >= today);

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-white p-6">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl font-bold text-center mb-2 text-green-700">
          🐾 PetCareMate
        </h1>
        <p className="text-center text-sm text-gray-500 mb-6">
          Organiza los cuidados de tus mascotas con recordatorios sencillos.
        </p>

        {/* Formulario */}
        <div className="border rounded-xl p-4 mb-6 bg-gray-50">
          <h2 className="text-lg font-semibold mb-3">Agregar recordatorio</h2>
          <div className="flex flex-col gap-3">
            <input
              type="text"
              value={petName}
              onChange={(e) => setPetName(e.target.value)}
              placeholder="Nombre de la mascota"
              className="border rounded-lg px-3 py-2 text-sm"
            />

            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="border rounded-lg px-3 py-2 text-sm"
            >
              <option value="vacuna">💉 Vacuna</option>
              <option value="baño">🛁 Baño</option>
              <option value="comida">🍖 Comida especial</option>
              <option value="revisión">👩‍⚕️ Revisión veterinaria</option>
              <option value="otro">✨ Otro</option>
            </select>

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="border rounded-lg px-3 py-2 text-sm"
            />

            <button
              onClick={handleAdd}
              className="mt-2 bg-green-600 text-white rounded-lg px-4 py-2 text-sm font-semibold hover:bg-green-700"
            >
              Agregar recordatorio
            </button>
          </div>
        </div>

        {/* Lista de tareas */}
        <h2 className="text-lg font-semibold mb-3 text-gray-700">
          📅 Próximos recordatorios
        </h2>

        {tasks.length === 0 ? (
          <p className="text-sm text-gray-500 text-center mb-4">
            No hay recordatorios todavía.
          </p>
        ) : (
          <ul className="flex flex-col gap-3">
            {upcoming.map((task) => (
              <li
                key={task.id}
                className={`flex justify-between items-center border rounded-lg p-3 ${
                  task.done ? "bg-green-50" : "bg-white"
                }`}
              >
                <div>
                  <p
                    className={`font-semibold ${
                      task.done ? "line-through text-gray-400" : "text-gray-800"
                    }`}
                  >
                    {task.petName} — {task.type}
                  </p>
                  <p className="text-xs text-gray-500">
                    {new Date(task.date).toLocaleDateString("es-CO", {
                      weekday: "short",
                      day: "numeric",
                      month: "short",
                    })}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => toggleDone(task.id)}
                    className={`text-xs px-2 py-1 rounded ${
                      task.done
                        ? "bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
                        : "bg-green-100 text-green-700 hover:bg-green-200"
                    }`}
                  >
                    {task.done ? "Desmarcar" : "Hecho"}
                  </button>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="text-xs px-2 py-1 rounded bg-red-100 text-red-700 hover:bg-red-200"
                  >
                    Eliminar
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        {/* Resumen */}
        {tasks.length > 0 && (
          <div className="mt-6 border-t pt-3 text-sm text-gray-600">
            <p>
              Total de recordatorios: <strong>{tasks.length}</strong>
            </p>
            <p>
              Completados:{" "}
              <strong>{tasks.filter((t) => t.done).length}</strong>
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
