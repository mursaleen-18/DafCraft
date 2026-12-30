# DafCraft

DafCraft is a learning project for an event management system built with Angular,
NestJS, and a SQL database.

## Planned workflow

1. An organizer signs in and creates an event, such as “Tech Meetup 2027”.
2. A participant signs in, browses available events, and registers for one.
3. The participant can view their registrations in **My Registrations**.

The backend will authenticate users and enforce organizer/participant
permissions. Event and registration data is modeled in SQL; the initial
PostgreSQL schema is in [`database/schema.sql`](database/schema.sql).

## Repository layout

```text
DafCraft/
├── backend/       # NestJS API
├── frontend/      # Angular client
├── database/      # SQL schema and database notes
├── docs/          # Architecture and API notes
├── .gitignore
└── README.md
```

## Project status

This repository currently contains the project foundation and database schema.
The Angular client and NestJS API have not yet been scaffolded, so login,
event-management, and registration flows are not runnable yet. See the
component READMEs for the planned responsibilities.
