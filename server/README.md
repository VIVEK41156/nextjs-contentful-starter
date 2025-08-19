## Server

Run dev API:

```bash
npm install
cp .env.example .env
npm run dev
```

Endpoints:

- GET `/api/blogs` – list posts
- GET `/api/blogs/:slug` – post detail
- POST `/api/newsletter` – subscribe { email }
- POST `/api/contact` – contact form { name, email, message }
- GET `/api/health` – server health

