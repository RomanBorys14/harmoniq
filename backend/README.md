# Harmoniq — Backend

REST API для Harmoniq. Контракт усіх endpoint'ів — [`openapi.yaml`](./openapi.yaml) (OpenAPI 3). Сервер віддає його як Swagger UI на `/api-docs`.

## Схема бази даних (MongoDB)

```mermaid
erDiagram
    USER ||--o{ ARTICLE : "owner"
    USER }o--o{ ARTICLE : "savedArticles"
    USER }o--o{ USER : "subscriptions"

    USER {
        ObjectId _id
        string name "2–32"
        string email "до 64, унікальний"
        string password "bcrypt-хеш, не повертається в API"
        string avatarUrl "Cloudinary URL або null"
        string avatarPublicId "Cloudinary public_id або null, не повертається в API"
        number articlesCount "за замовчуванням 0"
        ObjectId[] savedArticles "ref Article"
        ObjectId[] subscriptions "ref User, автори"
        number subscribersCount "за замовчуванням 0"
        date createdAt
        date updatedAt
    }
    ARTICLE {
        ObjectId _id
        string title "3–48"
        string text "очищений HTML, видимий текст 100–4000"
        string img "Cloudinary URL"
        string imgPublicId "Cloudinary public_id або null, не повертається в API"
        string date "YYYY-MM-DD"
        ObjectId owner "ref User"
        number bookmarksCount "за замовчуванням 0"
        date createdAt
        date updatedAt
    }
```

| Колекція | Індекси | Навіщо |
| --- | --- | --- |
| `users` | `email` (унікальний) | перевірка унікальності при реєстрації, логін |
| `users` | `articlesCount: -1` | список авторів і «Top Creators» |
| `articles` | `owner, date: -1` | статті автора |
| `articles` | `bookmarksCount: -1, date: -1` | фільтр «Popular» |
| `articles` | `date: -1` | фільтр «All» |

`articlesCount`, `bookmarksCount` і `subscribersCount` — лічильники, які оновлюються через `$inc` при створенні/видаленні статті, додаванні/видаленні закладки та підписці/відписці. Так сортування не потребує агрегацій.

## Прийняті рішення

ТЗ дозволяє команді вирішувати неоднозначні місця самостійно і фіксувати рішення в README (с. 10).

1. **Токен — тільки в `httpOnly` cookie `token`.** Backend-частина ТЗ вимагає cookie, frontend-частина згадує `localStorage`. Обираємо cookie: JavaScript не має доступу до токена. Frontend не зберігає токен, а при старті викликає `GET /api/users/me`, щоб відновити сесію. JWT живе 7 днів, refresh-токенів немає.
2. **Cookie між Vercel і Render.** Frontend і backend на різних доменах, тому cookie — `SameSite=None; Secure`, а CORS дозволяє тільки `FRONTEND_URL` з `credentials: true`. Якщо браузер блокує сторонні cookie, проксіюємо `/api` через rewrites Vercel, щоб запити йшли з того самого домену. Перевірено на Render: login/register ставить `token` з `HttpOnly; Secure; SameSite=None`, CORS відповідає `Access-Control-Allow-Credentials: true`, `GET /api/users/me` з цим cookie → `200`. Перевірку з браузера з Vercel зробимо після деплою frontend.
3. **Пагінація.** `?page=1&perPage=12` → `{ data, page, perPage, totalItems, totalPages, hasNextPage }`. `totalItems` — для «N articles», `hasNextPage` — для LoadMoreBtn. Статті — 12 на сторінку, автори — 20 (`perPage` до 50).
4. **Категорії «Popular» і «All» — це режими стрічки, не поле статті.** `GET /api/categories` віддає фіксований список, `id` передається як `type`. `type=popular` — за кількістю збережень у закладки (`bookmarksCount`), при рівності — новіші вище; `sortBy`/`sortOrder` ігноруються. `type=general` (як у ТЗ, с. 9; раніше `all`) — за `sortBy=date|bookmarksCount|title` і `sortOrder=asc|desc`, за замовчуванням від нових до старих. `search` шукає частину заголовка без урахування регістру, спецсимволи — буквально.
5. **Автори.** `GET /api/users` завжди сортує за кількістю статей. CreatorsPage бере 20 на сторінку, «Top Creators» на головній — `perPage=6`.
6. **Автор статті — з токена.** ТЗ описує поле «автор (4–50 символів)», але клієнт його не передає: сервер ставить `owner` з токена, а ім'я автора бере з профілю. Так неможливо опублікувати статтю від чужого імені.
7. **Дата публікації — рядок `YYYY-MM-DD`.** Frontend підставляє поточну дату за замовчуванням.
8. **Стан закладок.** `GET /api/users/me` повертає `savedArticles` — масив id. За ним frontend фарбує кнопку закладки на будь-якій картці без окремих запитів.
9. **Логаут завжди `204`.** Клієнт розлогінюється незалежно від відповіді, тому сервер просто очищує cookie, навіть якщо сесії вже немає.
10. **Формат помилок.** `{ message }`, а для `400` ще `errors: [{ field, message }]`, щоб frontend показав помилки біля полів.
11. **Файли.** Аватар і фото статті — JPEG, PNG або WebP до 1 МБ, зберігаються в Cloudinary. Інше → `400`. Старе зображення видаляється з Cloudinary після заміни аватара чи фото статті або видалення статті; помилка видалення тільки логується. Записи без `public_id` (seed, старі дані) пропускаються.
12. **Підписки.** Як закладки: `GET /api/users/me` повертає `subscriptions` — масив id авторів, `GET /api/users/:id` — `subscribersCount`. `POST` / `DELETE /api/users/:id/subscribe` ідемпотентні: лічильник змінюється, тільки якщо змінився список, і не стає від'ємним. Підписка на себе → `400`. `GET /api/users/me/subscriptions` — автори з пагінацією (20 на сторінку), за кількістю статей.
13. **Rich text у статтях.** `text` — HTML з редактора (frontend підтвердив, що редактор віддає HTML). При створенні й редагуванні сервер очищує його через `sanitize-html`: лишаються тільки `p, br, strong, em, u, h2, h3, ul, ol, li, a, blockquote`, усі атрибути, крім `href` у `a`, вирізаються, а `href` лишається тільки з `http(s)://` (`javascript:` і відносні посилання — ні). `<script>` вирізається разом із вмістом. Ліміт 100–4000 рахується по видимому тексту, сирий HTML — до 20 000 символів. Старі статті з простим текстом лишаються валідними; frontend може рендерити їх як HTML, але переноси `\n` тоді треба замінити на `<br/>`.

## Які дані бере кожен екран

| Екран (Figma) | Endpoint'и |
| --- | --- |
| Home | `GET /api/articles?type=popular`, `GET /api/users?perPage=6` |
| Register → Upload photo | `POST /api/auth/register` (одним запитом з фото) |
| Login / Exit | `POST /api/auth/login`, `POST /api/auth/logout` |
| Будь-яка сторінка при завантаженні | `GET /api/users/me` |
| Articles | `GET /api/categories`, `GET /api/articles?type=general\|popular&sortBy=&sortOrder=&search=&page=` |
| Article | `GET /api/articles/:id`, `GET /api/articles/:id/recommendations` |
| Кнопка закладки | `POST` / `DELETE /api/users/me/saved/:articleId` |
| Creators | `GET /api/users?page=` |
| Public profile | `GET /api/users/:id`, `GET /api/users/:id/articles`, `POST` / `DELETE /api/users/:id/subscribe` |
| My profile | `GET /api/users/me`, `GET /api/users/:id/articles`, `GET /api/users/me/saved`, `GET /api/users/me/subscriptions` |
| Create article | `POST /api/articles` |
| UserModal (ім'я, аватар) | `PATCH /api/users/me` |

## Після MVP

Додаткові задачі ТЗ, які робимо тільки після основних: пагінація з фільтрами й сортуванням замість LoadMore.
