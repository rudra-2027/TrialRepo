POST /api/brand/session
POST /api/brand/:sessionId/discovery
POST /api/brand/:sessionId/strategy
POST /api/brand/:sessionId/visual
POST /api/brand/:sessionId/validator
POST /api/brand/:sessionId/answer
GET  /api/brand/:sessionId/result

## Local client/server connection

The React client calls the Express server at:

```txt
http://localhost:5000/api/generate-brand
```

Useful backend endpoints:

```txt
GET  /api/health
GET  /api/agents
POST /api/generate-brand
POST /api/generate
```

Run the backend:

```bash
cd server
npm run dev
```

Run the frontend in a second terminal:

```bash
cd client
npm run dev
```

To point the client at a deployed backend, set `VITE_API_URL` in the client environment.
