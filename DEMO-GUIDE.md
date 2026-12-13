# ProFlow ERP — Client POC

Open `index.html` in any browser. No server, no install, no internet needed.

## Demo logins

Password pattern for everyone: **`<user id>@123`**

| User ID | Password | Role | Controls steps |
|---|---|---|---|
| `admin` | `admin@123` | Plant Head — sees everything, can override any stage | all 24 |
| `sales` | `sales@123` | Sales Coordinator | 1, 4, 5, 6 |
| `design` | `design@123` | Design Engineer | 2, 7, 8, 9, 10 |
| `purchase` | `purchase@123` | Purchase Officer | 3, 12 |
| `ppc` | `ppc@123` | PPC Executive | 11 |
| `quality` | `quality@123` | QA Inspector | 13, 17, 19 |
| `store` | `store@123` | Store Keeper | 14, 20 |
| `production` | `production@123` | Shop Floor Supervisor | 15, 16, 18 |
| `dispatch` | `dispatch@123` | Dispatch Incharge | 21, 22 |
| `finance` | `finance@123` | Accounts Manager | 23, 24 |

On the login screen every account is listed as a tappable tile that auto-fills the form.

## The 24 tracked steps (taken from the process flow chart)

| Phase (swimlane) | Steps | Owner departments |
|---|---|---|
| Request for Quotation | 1–6: RFQ → technical review → rate check → internal quote → submitted to customer → SO confirmed | Sales, Design, Purchase |
| Design / Sourcing | 7–12: product code & HSN/UOM → BOM → drawing + DXF → BOM review → PPC planning → PO release | Design, PPC, Purchase |
| Processing / QA / Mfg. | 13–19: inward inspection → store → nesting/cutting/bending → fabrication & welding → in-process inspection → final finishing → pre-dispatch inspection | QA, Stores, Production |
| Dispatch / Accounts | 20–24: packing & FG → RFD → stuffing/sealing/dispatch → invoice & packing list → delivered & closed | Stores, Dispatch, Finance |

Rework loops match the red reject lines on the chart: step 10 → 9, step 13 → 12, steps 17 and 19 → 16 (back to fabrication).

## Suggested 5-minute demo script

1. **Log in as `admin`.** Dashboard shows open orders, order value, delayed count, on-hold count, load by phase and a live activity feed.
2. **Open "Live Process Flow".** The four swimlanes from the chart, with a badge on every node showing how many orders are standing there right now — red badge means that order has blown its SLA. Click any node to list those orders.
3. **Open `SO-2609-013` (Thermax).** Full 24-step timeline: who signed off each step and when, plus the QA rejection note that sent it back to fabrication. Note it is sitting at step 19 with Quality.
4. **Log out, log in as `quality`.** "My Work Queue" now shows only what QA is holding up. Open the same order — the action panel is live for this user: *Mark complete & forward to Stores*, *Put on hold*, or *Reject — send back to step 16*.
5. **Mark it complete.** The order jumps to Stores & Packing, the activity log records "V. Rane completed a stage", and the flow board badge moves one node forward.
6. **Log in as `store`** to show the same order now waiting on them — proving the hand-off between departments.
7. Any other login (e.g. `dispatch` opening a QA-owned step) sees the stage **read-only**, with a note saying which department it is with and which step will come back to them.

**Reset Demo Data** in the sidebar puts everything back to the starting state before the next demo.

## What is real vs. mocked in this POC

**Real:** role-based login/logout with session persistence, per-department permissions, the 24-step routing engine, rework loops, hold/release, SLA and delay calculation, remark-mandatory actions, full audit trail, live flow board, department load, responsive layout (laptop / tablet / phone).

**Mocked:** data lives in the browser's `localStorage` — updates persist across logins and reloads on that machine but do not sync between devices. Nine sample sales orders are seeded. No file uploads, no Excel import, no email.

**For the production build**, the same screens sit on a real backend: replace the `load()` / `save()` pair and the `USERS` array with Firebase Auth + Firestore (config already in `fire.js`) or your own API — every other function already reads and writes through those two calls.
