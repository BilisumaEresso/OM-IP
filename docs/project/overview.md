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
| Current stage | MVP/prototype development has recently begun |

## Purpose

Develop a mobile and web platform that supports agricultural product trading, market-price information and transport coordination by improving product discovery, communication and access to relevant market information for farmers and eligible bulk buyers.

## Semester versus production delivery

The current semester submission is a pair of working prototypes under `prototypes/`:

- `prototypes/mobile/`: mobile-first PWA demonstrating Farmer and Buyer workflows.
- `prototypes/admin-web/`: responsive Administrator web prototype.

These are independent, demonstrable prototype projects. They are not isolated static HTML mockups and are not the production system.

The root-level production workspaces are reserved for the next semester:

- `mobile/`: React Native/Expo Farmer and Buyer application.
- `web/`: React user-facing Farmer and Buyer website.
- `admin-web/`: React Administrator website.
- `server/`: shared Node.js/Express API and MongoDB Atlas persistence.

The PWA is a format for this semester's mobile prototype, not a replacement for the planned native mobile production app.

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

## Selected production technologies

React Native/Expo mobile application; React user-facing website; React administrator web application; Node.js/Express REST API; MongoDB Atlas; JWT/bcrypt/role-based access; Cloudinary; AsyncStorage for native offline support; JSON translations for English, Amharic and Afaan Oromo; Postman, Git and GitHub; Render, Vercel and Expo tooling.

The semester PWA prototypes may use a separate web build tool and local synthetic data. Record their actual choices in their own project READMEs.

## Development method

The project follows the Prototyping Model. The five stages in Chapter One are reproduced in [the roadmap](roadmap.md). The current semester builds demonstrable prototypes; production implementation in the root application workspaces is planned for the next semester.
