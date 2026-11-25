# -NEXORA-
Technology opportunity platform connecting students and emerging tech talent with meaningful opportunities.

## Backend setup

The backend is a Node.js and Express REST API. MongoDB and other backend capabilities will be integrated in later implementation phases.

### Prerequisites

- Node.js 20 or newer
- npm

### Install

```bash
npm install
```

Create a local environment file:

```bash
copy .env.example .env
```

### Run

Development mode:

```bash
npm run dev
```

Production-style start:

```bash
npm start
```

The server listens on `http://localhost:5000` by default. Set `PORT` in `.env` to use another port.

### Health check

```http
GET /api/health
```

Example response:

```json
{
  "success": true,
  "data": {
    "status": "running"
  }
}
```
