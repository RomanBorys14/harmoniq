# Harmoniq

**Harmoniq** — вебплатформа для публікації та читання статей.

Користувачі можуть реєструватися, авторизуватися, створювати власні статті, переглядати статті інших авторів, зберігати вподобані матеріали в закладки та переглядати профілі авторів.

## Ідея проєкту

Harmoniq створюється як зручний простір для авторів і читачів.

Платформа вирішує проблему зручної взаємодії між авторами та читачами: автори можуть публікувати власні матеріали, а читачі — знаходити цікаві статті, переглядати профілі авторів та зберігати корисні матеріали.

Застосунок підтримує як публічний перегляд контенту, так і функціональність для авторизованих користувачів.

## Команда

| Учасник              | Роль                                     | Відповідальність                                                                             |
| -------------------- | ---------------------------------------- | -------------------------------------------------------------------------------------------- |
| **Борис Роман**      | Frontend Developer / Project Coordinator | Frontend, UI-компоненти, маршрутизація, інтеграція з API, GitHub Projects, координація задач |
| **Антон Григоренко** | Backend Developer / Technical Lead       | Backend, API, база даних, автентифікація, DevOps, тестування                                 |

Обидва учасники беруть участь у code review, обговоренні технічних рішень та тестуванні.

## Технології

### Frontend

* React
* Vite
* JavaScript
* React Router
* Redux Toolkit
* Axios

### Backend

* Node.js
* Express
* MongoDB
* Mongoose
* JWT
* Joi

### Інші інструменти

* Cloudinary — зберігання зображень
* Swagger / OpenAPI — документація API
* Jest + Supertest — тестування backend
* Vercel — deployment frontend
* Render — deployment backend

Детальне обґрунтування вибору технологій знаходиться у [TECH.md](./TECH.md).

## Основний функціонал

### Публічний функціонал

* перегляд головної сторінки;
* перегляд списку статей;
* фільтрація статей;
* перегляд окремої статті;
* перегляд списку авторів;
* перегляд профілів авторів.

### Функціонал авторизованого користувача

* реєстрація;
* завантаження аватара;
* авторизація;
* вихід з акаунта;
* перегляд власного профілю;
* створення статей;
* збереження статей у закладки;
* видалення статей із закладок.

## Структура репозиторію

```text
harmoniq/
├── frontend/
├── backend/
├── README.md
├── TECH.md
└── .gitignore
```

## Локальний запуск

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend — локальний запуск

Потрібен Node.js 22.9+ і MongoDB (локальна або Atlas).

```bash
cd backend
npm install
cp .env.example .env   # заповнити MONGODB_URL, FRONTEND_URL (напр. http://localhost:5173) тощо
npm run dev            # перезапускається при змінах у файлах
```

Тестові дані (20 авторів, 36 статей) — `npm run seed`. Працює лише на порожній базі, щоб не зіпсувати справжні дані; увійти можна як `user1@harmoniq.dev` … `user20@harmoniq.dev` з паролем `password123`.

Сервер стартує лише після підключення до MongoDB. Перевірка: `GET http://localhost:3000/api/health` → `200 { "status": "ok" }`.

```bash
npm test               # Jest + Supertest; MongoDB не потрібна — тести піднімають mongodb-memory-server
npm test -- --coverage # звіт покриття; поріг 70% у jest.config.js — нижче, і тести падають
```

Перший запуск `npm test` завантажує бінарник MongoDB (~100 МБ), тому триває довше. Прапорець `--experimental-vm-modules` у скрипті `test` потрібен: драйвер MongoDB 7 робить `import('os')`, і без прапорця в Jest підключення до бази зависає.

> Файл `.env` не додається до Git-репозиторію.

## Environment Variables

Для локального запуску необхідно створити `backend/.env` на основі [`backend/.env.example`](./backend/.env.example).

Секретні значення та ключі доступу не зберігаються у репозиторії.

## API Documentation

Swagger UI будується з [`backend/openapi.yaml`](./backend/openapi.yaml) і доступний на `/api-docs` (локально — `http://localhost:3000/api-docs`). Схема бази даних і прийняті рішення — [`backend/README.md`](./backend/README.md).

**API Documentation:** [https://harmoniq-api-3ghr.onrender.com/api-docs](https://harmoniq-api-3ghr.onrender.com/api-docs)

## Deployment

**Live application:** `TBD`

**Backend:** [https://harmoniq-api-3ghr.onrender.com](https://harmoniq-api-3ghr.onrender.com) (перевірка: [`/api/health`](https://harmoniq-api-3ghr.onrender.com/api/health))

### Backend на Render

Web Service з цього репозиторію: Root Directory `backend`, Build `npm ci`, Start `npm start`, Health Check Path `/api/health`.

Змінні середовища задаються в Render (Environment), не в репозиторії: `NODE_ENV=production` (вмикає cookie `SameSite=None; Secure`), `MONGODB_URL` (MongoDB Atlas), `JWT_SECRET`, `FRONTEND_URL` (точний origin frontend, без `/` в кінці — інакше CORS не пропустить cookie), `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`. `PORT` Render задає сам. В Atlas у Network Access дозволено `0.0.0.0/0`, бо безкоштовний Render не має статичної IP.

Безкоштовний інстанс засинає без запитів, тому перший запит після паузи триває до хвилини.

## Git Workflow

Основна гілка проєкту:

```text
main
```

Прямі push до `main` заборонені.

Розробка виконується у feature-гілках:

```text
feature/<task-name>
```

Після завершення задачі створюється Pull Request у `main`.

Для merge необхідний щонайменше **1 approval** від іншого учасника команди.

## Project Management

Для планування та відстеження задач використовується GitHub Projects.

Усі основні задачі проєкту створюються як Issues та розподіляються між учасниками команди.

## Status

Проєкт знаходиться на етапі початкового налаштування та підготовки до розробки.
