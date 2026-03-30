# first-ai-app

A full-stack AI chatbot powered by **AWS Bedrock** (Claude Haiku), with a **Fastify** API backend and a **React + Vite** frontend.

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18+
- An AWS account with **Bedrock** access enabled in `us-east-2`
- AWS credentials configured locally (`~/.aws/credentials`) or via environment variables

---

## Project Structure

```
first-ai-app/
├── index.js          # Fastify API server
├── package.json
└── client/           # Vite + React frontend
    ├── src/
    │   └── App.jsx
    └── vite.config.js
```

---

## Setup

### 1. Install root dependencies
```bash
npm install
```

### 2. Install client dependencies
```bash
cd client && npm install
```

---

## Running the App

Open **two terminals** from the project root:

**Terminal 1 — API server** (runs on `http://localhost:3000`)
```bash
npm run server
```

**Terminal 2 — React dev server** (runs on `http://localhost:5173`)
```bash
npm run client
```

Then open **http://localhost:5173** in your browser.

---

## How It Works

1. The user types a message in the React UI and clicks **Send**
2. The frontend POSTs `{ message }` to `/chat`
3. Vite proxies the request to the Fastify server at `localhost:3000`
4. Fastify sends the message to **AWS Bedrock** using the `ConverseCommand` with the Claude Haiku model
5. Bedrock returns a response, which Fastify sends back as `{ reply: "..." }`
6. The React UI displays the reply below the input

---

## API

### `POST /chat`

**Request body**
```json
{ "message": "Your prompt here" }
```

**Response**
```json
{ "reply": "AI response text" }
```

---

## Model

- **Provider:** Anthropic via AWS Bedrock
- **Model ID:** `us.anthropic.claude-haiku-4-5-20251001-v1:0`
- **Region:** `us-east-2`
