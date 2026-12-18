# Semester Prototype Projects

This directory contains two independent, frontend-only, English-only React applications for the current semester. Amharic and Afaan Oromo localization (`FR-17`, `NFR-02`) remain part of the next-semester production scope and are deferred from the semester prototypes.

| Project | Directory | Users | Delivery |
|---|---|---|---|
| Mobile marketplace | mobile/ | Farmer and Buyer | Installable, mobile-first PWA |
| Administrator | admin-web/ | Administrator | Responsive web application |

Both projects use synthetic seed data, local repositories and browser storage. They do not require or call a backend, API, database, external authentication provider or other service.

The two applications have independent browser storage. Changes made in one prototype do not synchronize to the other; their starting seed datasets are aligned for demonstration.

Seed data is initialized only once. Reloads preserve local demo changes. Each project has a reset utility. Never use real personal information or production credentials. Simulated sign-in is not a security control.

The root mobile/, web/, admin-web/ and server/ workspaces remain reserved for the production system planned for next semester.
