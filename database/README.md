# Database

The initial schema targets PostgreSQL and is defined in [`schema.sql`](schema.sql).
It models user roles, events owned by organizers, and participant registrations.

Apply the schema to an empty PostgreSQL database with:

```sh
psql "$DATABASE_URL" -f database/schema.sql
```

The application must verify that only organizers create events and only
participants register for events. The unique constraint on an event/participant
pair prevents duplicate registrations.
