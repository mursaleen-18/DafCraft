# Initial architecture

- **Angular (`frontend/`)** presents role-appropriate screens and calls the API.
- **NestJS (`backend/`)** handles sign-in, authorization, event discovery,
  event creation, and registration operations.
- **PostgreSQL (`database/`)** stores accounts, events, and registrations.
  `password_hash` stores password hashes only; plaintext passwords must never be
  stored.

The core relationships are one organizer to many events, and participants to
events through registrations. A participant's registration list is queried
through their participant ID. The API must check account roles on writes; the
database schema enforces valid role values and prevents duplicate registrations.

This is a design foundation, not a deployed or runnable application. API routes,
authentication/session strategy, migrations, and UI screens remain to be
implemented.
