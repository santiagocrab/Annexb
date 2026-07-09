# USC-GOMS · Annex B

**University Student Council Governance and Operations Management System** — a high-fidelity frontend mockup for **USC Resolution No. 31, Series of 2026**.

Built for pilot implementation, stakeholder demos, and IRG evaluation. Navy, white, gray, and gold — official USC governance aesthetic.

---

## Quick Start

```bash
npm install
npm run dev
```

Open **http://localhost:5173** (or the next available port Vite assigns).

```bash
npm run build    # production build
npm run preview  # preview production build
```

---

## Role-Based Access (4 System Roles)

| Role | Portal focus |
|------|----------------|
| **System Administrator** | Users, security, audit logs, system config |
| **Chairperson** | Executive dashboard, committee management, approvals, council calendar |
| **Vice Chairperson** | Supervision, legislative sessions, reports, full council calendar |
| **Councilor** | My Committees, assignments, personal calendar, profile |

Use the **role switcher** in the header to explore each portal.

### Councilor model (one account, many committees)

Committee Chair and Committee Member are **not separate logins**. Each councilor has one profile; permissions are **per committee**:

| Councilor | Committee roles (demo) |
|-----------|------------------------|
| **James Remegio** | Information (Chair), Media, Rules & Dev, External Affairs (Member) |
| **Kim Ashley Galfo** | Media (Chair), Information, Academic Affairs (Member) |

Switch councilor profiles in the header when viewing as **Councilor**.

---

## Official USC Roster (AY 2025–2026)

| Office | Name |
|--------|------|
| Chairperson | Rian Phillipe Jose Altavas |
| Vice Chairperson | Shalene Margaret Joy Cachuela |

**17 Councilors:** Cymar John Adraneda, May Ann Calantas, Beneil Christian Caperocho, Kyle Mekah Ann Dela Peña, Meriel Faith Dumapit, Kim Ashley Galfo, Martini Dirk Amare Gayares, Adriane Legislador, Kurt Andrei Lozada, Jeb Hombrebueno, Ada Tamia Misplacido, Justine Panes, Daron Matthew Parreño, James Remegio, Reaven Blair Siasat, Riena Mae Tabing, Adrianne Theresa Treyes

Roster source of truth: `src/data/uscRoster.ts`

---

## Governance Calendar

Interactive, color-coded calendar with month navigation, day selection, filters, and upcoming events.

| Color | Event type |
|-------|------------|
| Gold | Legislative sessions *(Vice Chairperson)* |
| Navy | Executive meetings |
| Violet | Committee meetings |
| Rose | Deadlines |
| Emerald | Committee reports |
| Sky | Assigned tasks |

- **Chairperson** — committees, executive meetings, deadlines, reports (no legislative sessions)
- **Vice Chairperson** — full council calendar **including legislative sessions**
- **Councilor** — personal schedule merged with council events

---

## Committee Management

- **20 standing committees** — editable in `src/data/committees.ts`
- Per-committee overview, masterlist, task board
- Multi-committee membership for councilors
- Assign Task modal (priority, status, due date, attachments)
- Committee reports (not accomplishment reports)

---

## Tech Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4
- Lucide React

---

## Project Structure

```
src/
├── components/     # UI, layout, committee, calendar
├── context/        # Councilor profile context
├── data/           # Committees, roster, calendar, dummy data
├── pages/roles/    # Per-role dashboards
└── types/          # RBAC types
```

---

## Note

Frontend mockup only — dummy data, no backend or real authentication. Safe for demos and annex documentation.

---

*USC · University Student Council · Governance and Operations Management System*
