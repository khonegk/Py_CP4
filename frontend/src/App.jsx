import { useEffect, useState } from "react";

const EVENTS_URL = "http://127.0.0.1:8000/events/progress";

export default function App() {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("Подключение к серверу…");

  useEffect(() => {
    const source = new EventSource(EVENTS_URL);

    source.addEventListener("open", () => {
      setStatus("Задача выполняется");
    });

    source.addEventListener("progress", (event) => {
      const data = JSON.parse(event.data);
      setProgress(data.progress);
      setStatus(`Выполнено: ${data.progress}%`);
    });

    source.addEventListener("complete", (event) => {
      const data = JSON.parse(event.data);
      setProgress(100);
      setStatus(data.message || "Задача завершена");
      source.close();
    });

    source.onerror = () => {
      setStatus("Не удалось соединиться с сервером. Проверь, запущен ли backend.");
      source.close();
    };

    return () => source.close();
  }, []);

  return (
    <main className="card">
      <h1>Выполнение задачи</h1>
      <p role="status">{status}</p>
      <progress max="100" value={progress} aria-label="Прогресс выполнения" />
      <strong>{progress}%</strong>
    </main>
  );
}
