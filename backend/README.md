# Backend

The API will be implemented with NestJS. It is responsible for authenticating
users, enforcing organizer and participant permissions, and persisting event
and registration data using the SQL schema in `../database/schema.sql`.

Planned API capabilities:

- Sign in as an organizer or participant.
- Allow organizers to create events.
- Let participants browse events and register.
- Return the signed-in participant's registrations.

The NestJS application has not been scaffolded yet.
