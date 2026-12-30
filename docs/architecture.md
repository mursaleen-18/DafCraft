# DafCraft architecture

## Stack

- **Frontend:** Angular standalone application
- **API:** NestJS REST API
- **Persistence:** MySQL 8.4 with TypeORM entities

The Angular development server runs at `http://localhost:4200`; the API listens on `http://localhost:3000` and uses the `/api` prefix. The API allows requests from the configured `FRONTEND_URL`.

## Initial domain model

- A user has an `organizer` or `participant` role.
- An organizer owns the events they create.
- Participants register for events through a unique event/participant pair.
- Registration status supports `registered` and `cancelled`.

The SQL tables are defined in `database/schema.sql`; matching TypeORM entities live under `backend/src`.

## Example application flow

1. An organizer authenticates.
2. The organizer creates an event such as “Tech Meetup 2027”.
3. A participant authenticates and browses available events.
4. The participant registers for an event.
5. The participant views their registrations.

The current scaffold includes the app shells, database model, and API health check. Authentication and the event/registration endpoints and screens remain feature work.
