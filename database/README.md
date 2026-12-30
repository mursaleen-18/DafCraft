# MySQL database

DafCraft uses MySQL 8.4 with TypeORM. The initial schema is in `schema.sql`.

## Docker Compose

1. Copy `.env.example` to `.env`.
2. Copy `../backend/.env.example` to `../backend/.env` and use the same `DB_NAME`, `DB_USER`, and `DB_PASSWORD` values.
3. Start MySQL from this directory. The schema is automatically created the first time the data volume is initialized:

   ```bash
   docker compose up -d
   ```

If you use an existing MySQL server instead, run `schema.sql` against the `DB_NAME` database after creating it. The Docker initialization script only runs for a fresh data volume; to intentionally recreate a local database, stop Compose and remove its named volume with `docker compose down -v` before starting it again.

To stop the database while retaining its data, run `docker compose down`.

## Tables

- `users` stores organizers and participants, distinguished by `role`.
- `events` stores event details and the organizer that created each event.
- `registrations` links participants to events and prevents duplicate registrations for the same event.

The API has TypeORM synchronization disabled; make schema changes through SQL scripts or migrations rather than automatic schema synchronization.
