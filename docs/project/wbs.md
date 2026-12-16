# Work Breakdown Structure

Copied from Chapter One, section 1.13, Table 1.14. Leads and supporting members retain the chapter's assignments.

| WBS code | Work package / deliverable | Lead responsibility | Supporting members |
|---|---|---|---|
| 1.0 | Project coordination and requirements | Bilisuma Ereso | Alazar Dawit; all members |
| 1.1 | Research preparation, planned interviews, and stakeholder information organization | Alazar Dawit | Bilisuma Ereso; Biniyam Mitiku |
| 1.2 | Requirements analysis and backlog prioritization | Bilisuma Ereso | Alazar Dawit; Abinu Mathewos |
| 2.0 | System and interface design | Eyob Beneberu | Bilisuma Ereso; Abinu Mathewos |
| 2.1 | UI/UX prototypes and design consistency | Eyob Beneberu | Bilisuma Ereso |
| 2.2 | System architecture and database design | Abinu Mathewos | Rabira Asfaw; Bilisuma Ereso |
| 3.0 | Application development | Abinu Mathewos | Bilisuma Ereso; Rabira Asfaw; Biniyam Mitiku |
| 3.1 | Backend APIs and database implementation | Abinu Mathewos | Rabira Asfaw |
| 3.2 | Security and authentication implementation | Rabira Asfaw | Abinu Mathewos |
| 3.3 | Mobile and frontend implementation | Bilisuma Ereso | Biniyam Mitiku |
| 3.4 | Web administration interface | Bilisuma Ereso | Biniyam Mitiku; Eyob Beneberu |
| 4.0 | Integration, testing, and refinement | Abinu Mathewos | Rabira Asfaw; Bilisuma Ereso; Eyob Beneberu |
| 4.1 | User walkthrough coordination and feedback | Alazar Dawit | Eyob Beneberu; Bilisuma Ereso |
| 4.2 | Project reports and technical documentation | Biniyam Mitiku | Alazar Dawit; all members |
| 4.3 | Final presentation and handover materials | Biniyam Mitiku | Bilisuma Ereso; all members |

## Semester PWA implementation mapping

The table above preserves Chapter One's original WBS wording and assignments. For this semester's PWA delivery, the team maps the work as follows without changing the source WBS:

- **WBS 3.1–3.2:** shared REST API, persistence, authentication and server-side security for both frontends.
- **WBS 3.3:** Farmer/Buyer user-facing PWA frontend in `web/` (the academic WBS label remains unchanged).
- **WBS 3.4:** Administrator web frontend in `admin-web/`.
- **WBS 4.0:** integrate both web clients with the shared backend and test end-to-end workflows.
- **WBS 4.1:** coordinate user walkthroughs and PWA feedback when stakeholder access is available.

This mapping reflects the current semester implementation direction. The PWA substitution for the Chapter One native mobile client requires advisor confirmation; see [Semester Submission Plan](semester-submission.md).
