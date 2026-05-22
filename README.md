# jasa-raharja-be

Backend Express untuk endpoint chat AI menggunakan DeepSeek.

## Prasyarat

- Node.js 18+

## Setup

1. Install dependencies

```bash
npm install
```

2. Buat file `.env` di root project:

```env
PORT=5000
DEEPSEEK_BASE_URL=https://api.deepseek.com
DEEPSEEK_MODEL=deepseek-chat
DEEPSEEK_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

3. Jalankan server

Jika `npm` di PowerShell terblokir execution policy, jalankan langsung:

```bash
node server.js
```

## Endpoint

### Health check

`GET /`

### Chat

`POST /api/chat`

Body JSON:

```json
{
  "message": "Halo",
  "history": [
    { "role": "user", "text": "Pertanyaan sebelumnya" },
    { "role": "model", "text": "Jawaban sebelumnya" }
  ]
}
```

Response JSON:

```json
{
  "reply": "..."
}
```
