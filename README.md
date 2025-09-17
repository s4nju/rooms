# Rooms CLI

A prompt-to-room planner CLI that generates structured room plans using Gemini AI and saves them to SQLite.

## Packages Used

**AI**: `@langchain/google-genai`, `@langchain/langgraph`, `zod`

**Database**: `drizzle-orm`, `better-sqlite3`

**Utilities**: `dotenv`, `tsx`, `typescript`

## Environment

Create `.env` file:

```
GOOGLE_API_KEY=your_google_genai_api_key
```

## Setup

```bash
npm install
npm run db:generate
npm run db:migrate  # creates SQLite DB
```

## Usage

```bash
# Run
npm run build && node dist/cli.js --prompt "Vacation to Madrid" ## Build and Run
```

**Requires Node.js >= 18**
