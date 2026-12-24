# Project Plan

**Status**: Awaiting Integration
**Created**: 2026-12-24
**Mode**: NEW

---

## 1. Project Overview

**Goal**: Build a responsive, public, frontend-only conference website for CIPHER-2028 at NIT Jalandhar. All proposal-confirmed content is preserved, while unavailable details remain clearly marked as tentative or a placeholder.

**App Type**: Static

**API Login**: No

**Mode**: NEW

**Deployment Plan**: No deployment plan found

---

## 2. Frontend — Web App

| Component | Technology |
|-----------|-----------|
| **Language** | TypeScript |
| **Framework** | React + Vite |
| **Package Manager** | npm |
| **Test Runner** | vitest |
| **Mocking Library** | vi.mock |
| **Test Command** | npm test |

---

## 3. Services Required

| Azure Service | Role in App | Environment Variable | Default Value (Local) | Classification |
|---------------|------------|---------------------|----------------------|----------------|
| None | Public static conference content | — | — | Essential |

No backend, Azure Functions, datastore, authentication, or storage service is planned.

---

## 4. Prerequisites

### Run

| Tool | Service(s) | Installed | Version |
|------|------------|-----------|---------|
| Node.js | * | ✅ | v24.20.0 |
| npm | * | ✅ | 11.19.0 |
| Git | * | ✅ | 2.55.0.windows.5 |
| Visual Studio Code | * | ✅ | 1.150.0 |

### Debug

| Tool | Service(s) | Installed | Version |
|------|------------|-----------|---------|
| Microsoft Edge Tools for VS Code | frontend | ❓ | — |

---

## 6. Design System & UI

**Component Library**: Fluent UI v9
**Style Direction**: Formal academic-conference visual design with a strong institutional header, restrained blue and green accents, clear content hierarchy, accessible cards, and responsive navigation.
**Typography**: Segoe UI, system-ui

### Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `primary` | `#123B66` | Institutional headings, primary links, and conference actions |
| `accent`  | `#2E7D32` | NIT Jalandhar-inspired highlights and active navigation |
| `surface` | `#F7F9FC` | Page, card, and header backgrounds |
| `text`    | `#172033` | Conference names, body text, and committee names |
| `muted`   | `#617086` | Dates, captions, affiliations, and secondary labels |
| `border`  | `#D8E0EA` | Card boundaries, table dividers, and section separators |

### Pages

| Page | Route | Purpose | Layout |
|------|-------|---------|--------|
| Home | `/` | Introduce CIPHER-2028, dates, venue, and conference theme | `header, nav, hero, grid, card-list, footer` |
| About | `/about` | Explain the conference, second-edition context, and scope | `header, nav, hero, main, split(a|b), footer` |
| Call for Papers | `/call-for-papers` | Show the five conference tracks and the 2027–2028 timeline | `header, nav, hero, card-list, table, footer` |
| Committees | `/committees` | Present organizing roles and advisory/technical committees | `header, nav, tabs, card-list, table, footer` |
| Registration | `/registration` | Present tentative fees and registration information | `header, nav, hero, table, actions, footer` |
| Previous Edition | `/previous-edition` | Link to verified first-edition proceedings and summarize proposal facts | `header, nav, hero, main, actions, footer` |
| Contact | `/contact` | Provide proposal-confirmed contacts and venue address | `header, nav, hero, split(a|b), table, footer` |

### Sample Content

For each page above, use only the following verified or explicitly tentative proposal data.

```
Home — conference record:
| Field | Verified/Tentative Value |
| Name | 2nd International Conference on Intelligent Processing, Hardware, Electronics, and Radio Systems (CIPHER-2028) |
| Theme | Convergence of Intelligent Processing, Advanced Hardware, and Emerging Electronic and Radio Technologies for Next-Generation Intelligent Systems |
| Dates | 24–26 March 2028 — tentative; organizers remain flexible |
| Venue | Dr B R Ambedkar National Institute of Technology, Jalandhar, Punjab, India |

About — edition record:
| Field | Verified/Tentative Value |
| Edition | Second Edition |
| Scope | Artificial Intelligence and Machine Learning; VLSI and Semiconductor Technologies; Analog and Mixed-Signal Integrated Circuits; Advanced Communication Systems; RF and Microwave Engineering; Antenna Technologies; 5G/6G Communication; Embedded Systems; Internet of Things; Cyber-Physical Systems |
| First Edition | 928 submissions; 264 accepted and published — proposal-reported |
| Proceedings | https://ieeexplore.ieee.org/xpl/conhome/11523725/proceeding |

Call for Papers — tracks:
| Track | Track Chair |
| Intelligent Processing, Artificial Intelligence and Emerging Computing | Prof. Arun K. Khosla; Dr. Nagendra Pratap Singh; Dr. Manjeet Singh; Dr. Bodile Roshan Mukindrao |
| VLSI, Semiconductor Technologies and Electronic Hardware | Prof. Ashish Raman; Dr. Ankur Kumar; Dr. Kundan Kumar; Dr. Pheiroijam Pooja |
| Communication, RF, Microwave and Antenna Systems | Dr. Deepti Kakkar; Dr. Rohit Singh; Dr. Kappala Vinod Kiran |
| Embedded Systems, IoT, Robotics and Intelligent Automation | Dr. Sukhwinder Singh; Dr. Pawan Kumar Verma; Dr. Sachchidanand |
| Biomedical Electronics, Power and Sustainable Technologies | Prof. B. S. Saini; Dr. Tarun Chaudhary; Dr. V. Narasimha Nayak |

Committees — key roles:
| Role | Name |
| Chief Patron | Prof. B. K. Kanaujia, Director, NIT Jalandhar |
| Co-Patron | Prof. Rohit Mehra, Dean R&C, NIT Jalandhar; Prof. Anish Sachdeva, Registrar, NIT Jalandhar |
| Conference Chair | Prof. Ashish Raman, NIT Jalandhar |
| Organizing Secretary | Dr. Aijaz Mehdi Zaidi, NIT Jalandhar |
| Technical Program Chair | Prof. Manoj Kumar, NIT Delhi; Prof. Mamta Khosla, NIT Jalandhar |
| Publication Chair | Dr. Nitesh Kashyap, NIT Jalandhar; Dr. Lov Kumar, Kurukshetra |

Registration — tentative milestones:
| Milestone | Date |
| Full Paper Submission | 31 October 2027 |
| Acceptance Notification | 25 December 2027 |
| Camera Ready Paper Submission | 15 January 2028 |
| Early Bird Registration | 30 January 2028 |
| Regular Registration | 15 February 2028 |
| Conference | 24–26 March 2028 |

Previous Edition — proceedings: Open the verified first-edition IEEE proceedings at the proposal-provided URL.

Contact — proposal-confirmed contacts:
| Name | Position | Email | Phone |
| Prof. Ashish Raman | Conference Chair | ramana@nitj.ac.in | 9888217273 |
| Dr. Ankur Kumar | Organizing Secretary | ankurkumar@nitj.ac.in | 9837012205 |
```

Committee and speaker lists longer than the sample records remain available for full page data extraction from the proposal. Names and affiliations are tentative where the proposal labels organizational details as tentative.

---

## 7. Project Structure

```
.
├── package.json
├── vite.config.ts
├── tsconfig.json
├── index.html
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── ConferenceHero.tsx
│   │   ├── TrackCard.tsx
│   │   └── CommitteeTable.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── CallForPapers.tsx
│   │   ├── Committees.tsx
│   │   ├── Registration.tsx
│   │   ├── PreviousEdition.tsx
│   │   └── Contact.tsx
│   ├── data/
│   │   └── conference.ts
│   └── assets/
│       └── images/
└── tests/
    └── conference.test.ts
```

---

## 8. Route Definitions

| # | Method | Path | Description | Request Body | Response Body | Status Codes |
|---|--------|------|-------------|-------------|--------------|-------------|
| 1 | GET | `/` | Conference home page | — | Static React page | 200 |
| 2 | GET | `/about` | Conference purpose and edition | — | Static React page | 200 |
| 3 | GET | `/call-for-papers` | Tracks and important dates | — | Static React page | 200 |
| 4 | GET | `/committees` | Organizing and advisory committees | — | Static React page | 200 |
| 5 | GET | `/registration` | Tentative fees and milestone information | — | Static React page | 200 |
| 6 | GET | `/previous-edition` | Previous edition and verified proceedings link | — | Static React page | 200 |
| 7 | GET | `/contact` | Venue and proposal-confirmed contacts | — | Static React page | 200 |

---

## 9. Next Steps

1. Run **azure-project-scaffold** to execute this plan and build the static React frontend.
2. Verify proposal-confirmed content, tentative labels, responsive layouts, and internal navigation.
3. Run the frontend test suite and a local Vite preview.
4. Use Azure deployment only later if the project owner explicitly requests hosting infrastructure.
