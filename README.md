# Live Progress with Server-Sent Events

Учебный проект для контрольной точки по теме подключения SSE к React. Backend на FastAPI отправляет именованные события о ходе выполнения задачи, а React получает их через встроенный браузерный API `EventSource` и обновляет индикатор без перезагрузки страницы и без поллинга.

## Стек

- Python, FastAPI, `sse-starlette`, Uvicorn
- React, Vite, JavaScript
- Server-Sent Events (SSE), `EventSource`

## Структура проекта

```text
Py_CP4/
├── backend/
│   ├── main.py
│   └── requirements.txt
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       └── style.css
└── README.md
```

## Установка и запуск

Запусти backend в первом терминале:
```powershell
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```
Backend будет доступен по адресу `http://127.0.0.1:8000`.

Запусти frontend во втором терминале из корня проекта:
```powershell
cd frontend
npm install
npm run dev
```
Открой адрес, который покажет Vite, обычно `http://localhost:5173`. Для работы приложения должны быть запущены оба сервера.