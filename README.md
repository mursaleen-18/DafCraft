# DafCraft

DafCraft is a learning project for an event management system built with Angular, NestJS, and MySQL.

## Project structure

- `frontend/` - Angular single-page application
- `backend/` - NestJS REST API with TypeORM
- `database/` - MySQL schema, local database configuration, and setup instructions
- `docs/` - project architecture and workflow notes

## Prerequisites

- Node.js 22.12 or newer in the Node 22 line
- npm
- Docker Desktop, or a local MySQL 8 server

## Start the project

1. Copy `database/.env.example` to `database/.env` and `backend/.env.example` to `backend/.env`.
2. Set the same database name, user, and password in both files.
3. From `database/`, start MySQL:

   ```bash
   docker compose up -d
   ```

4. Install and start the API:

   ```bash
   cd backend
   npm install
   npm run start:dev
   ```

   The health endpoint is available at `http://localhost:3000/api/health`.

5. In another terminal, install and start Angular:

   ```bash
   cd frontend
   npm install
   npm start
   ```

   Open `http://localhost:4200`.

The initial SQL schema is in `database/schema.sql`. Docker applies it automatically when initializing a fresh MySQL volume; see [database setup](database/README.md) for details and manual setup.

## Planned workflow

The initial database model supports organizer and participant accounts, events, and registrations. The example workflow is documented in [docs/architecture.md](docs/architecture.md); authentication and event/registration API features can be built on this foundation.

## Development

- Backend tests: `npm --prefix backend test`
- Frontend tests: `npm --prefix frontend test`
- Backend production build: `npm --prefix backend run build`
- Frontend production build: `npm --prefix frontend run build`
