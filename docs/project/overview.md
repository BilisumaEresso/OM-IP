# Project Overview

## Identity

| Field | Detail |
|---|---|
| Project | OmishGo |
| Title | A Mobile and Web Platform for Agricultural Marketplace, Market Price Analysis, and Transport Coordination |
| Course | Industrial Project I |
| Institution | Addis Ababa University |
| School | School of Information Science |
| College | College of Natural and Computational Sciences |
| Advisor | Lemlem H. |
| Method | Prototyping Model |
| Current stage | MVP development has only recently begun |

## Purpose

Develop a platform that supports agricultural product trading, market-price information and transport coordination by improving product discovery, communication and access to relevant market information for farmers and eligible bulk buyers.

## Current semester implementation direction

The team intends to submit a **working PWA-based application**, not isolated static HTML mockups:

- `web/`: Farmer and Buyer marketplace PWA.
- `admin-web/`: Administrator workspace.
- `server/`: shared Node.js/Express API and persistent backend.

The PWA should be a demonstrable working product that connects to the shared backend and implements a prioritized set of approved end-to-end workflows. It is not intended to be a collection of screen-only mockups.

## Academic source alignment

Chapter One specifies a React Native/Expo mobile application for Farmers and Buyers and a React web administration interface. The current semester direction replaces the separate native mobile client with a responsive PWA for the submission. This is an implementation/delivery adaptation requested by the project team; advisor confirmation is required before treating it as an approved change to the academic implementation plan. See [Semester Submission Plan](semester-submission.md).

The adaptation does not change the initial actors, approved business rules or feature scope in Chapters One to Three.

## Current context

- OmishGo is an academic student group project, not a system commissioned by an external company.
- There is no confirmed institutional partner or operational marketplace.
- Meki farmers' union and agricultural cooperatives agreed to participate in requirements gathering; planned structured interviews have not yet been completed.
- Koka is a potential additional location only; it is not confirmed.
- Neither Meki nor Koka is currently a confirmed pilot or deployment site.
- Chapter Two describes preliminary informal phone conversations and qualitative process understanding; do not invent participant counts, percentages or quotations.

## Initial actors

| Actor | Purpose |
|---|---|
| Farmer | Offer agricultural produce for bulk sale, maintain listings and respond to buyers |
| Buyer | Eligible wholesaler, retailer, restaurant, institutional kitchen or other purchaser meeting quantity and identity requirements |
| Administrator | Review accounts and oversee authorized user, listing, order and market information |

Cooperatives, farmers' unions, transport providers and agricultural development agents are stakeholders in the wider market environment, not direct MVP actors with dedicated system accounts.

## Shared backend and data

The selected backend technologies remain Node.js, Express, REST and MongoDB Atlas, with JWT/bcrypt/role-based access and Cloudinary where enabled. JSON resources provide English, Amharic and Afaan Oromo interface text. Browser-side offline storage and the PWA implementation tooling are TBD.

## Development method

The project follows the Prototyping Model. The five stages in Chapter One are reproduced in [the roadmap](roadmap.md). Stages may repeat after testing or feedback; they are planned activities, not proof of completion. The semester submission is the working PWA product described in [Semester Submission Plan](semester-submission.md).
