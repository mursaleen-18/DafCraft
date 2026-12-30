# DafCraft API

NestJS REST API using TypeORM and MySQL.

## Setup

1. Copy `.env.example` to `.env` and configure the MySQL connection.
2. Start MySQL with Docker Compose (which initializes the schema automatically), or apply `../database/schema.sql` to an existing MySQL database as described in [database setup](../database/README.md).
3. Install dependencies and start the API:

   ```bash
   npm install
   npm run start:dev
   ```

The API listens on port `3000` by default. `GET /api/health` is a basic health check.

## Commands

- `npm run build` - compile the application
- `npm test` - run unit tests
- `npm run test:e2e` - run end-to-end tests
