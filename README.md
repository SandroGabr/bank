# Bank API

Wallet and payment processing API (accounts, balances, transfers), that is currently still in development - built with **Node.js, TypeScript, Fastify, PostgreSQL, and Prisma**.

## Requirements

- Node.js 26
- npm
- Docker and Docker Compose

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/SandroGabr/bank.git
cd bank
```

### 2. Configure environment variables

Create your local environment file from the example:

```bash
cp .env.example .env
```

The default configuration uses:

- Database: `bank`
- User: `application_master`
- Port: `5435`

### 3. Start PostgreSQL

```bash
docker compose up -d --wait
```

### 4. Install dependencies

```bash
npm ci
```

### 5. Start the application

```bash
npm run dev
```

The app runs on `http://localhost:3000` by default. Check it with:

```bash
curl localhost:3000/health
```

## Available Endpoints

| Method | Endpoint     | Description                                                                 |
| ------ | ------------ | --------------------------------------------------------------------------- |
| GET    | `/health`    | Checks application health.                                                  |
| GET    | `/health/db` | Checks database connectivity. Returns `503` if the database is unavailable. |

## Available Scripts

| Command             | Description                                                    |
| ------------------- | -------------------------------------------------------------- |
| `npm run dev`       | Starts the development server with watch mode.                 |
| `npm run build`     | Generates the Prisma client and compiles TypeScript.           |
| `npm run typecheck` | Runs TypeScript type checking without generating build output. |
| `npm start`         | Starts the compiled application in production mode.            |

## Project Structure

```text
src/
├── config/       # Environment configuration
├── plugins/      # Fastify plugins, including Prisma
├── routes/       # API routes
├── types/        # TypeScript type definitions
├── app.ts        # Fastify application setup
└── index.ts      # Application entry point

prisma/           # Prisma schema and migrations
.github/          # GitHub workflows and PR template
```

## CI

GitHub Actions runs the following checks on pull requests targeting `main` and pushes to `main`:

- Dependency installation
- TypeScript type checking
- Production build
