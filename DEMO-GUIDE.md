# ProFlow ERP — Client POC

Open `public/index.html` in any browser. No server, no install, no internet needed.
(To run it the way Firebase serves it: `firebase serve --only hosting --port 5050`, then open http://localhost:5050.)

## Demo logins

Every account uses the same password: **`password`**

The login form opens pre-filled with `admin` / `password`. Below the form, every username is listed; tap one to fill it in.

| User ID | Role | Controls steps | Sees order value (₹) |
|---|---|---|---|
| `admin` | Plant Head — sees everything, can act on any stage | all 24 | yes |
| `sales` | Sales Coordinator | 1, 4, 5, 6 | yes |
| `design` | Design Engineer | 2, 7, 8, 9, 10 | — |
| `purchase` | Purchase Officer | 3, 12 | yes |
| `ppc` | PPC Executive | 11 | — |
| `quality` | QA Inspector | 13, 17, 19 | — |
| `store` | Store Keeper | 14, 20 | — |
| `production` | Shop Floor Supervisor | 15, 16, 18 | — |
| `dispatch` | Dispatch Incharge | 21, 22 | — |
| `finance` | Accounts Manager | 23, 24 | yes |

## What each role sees

| Page | admin | Department roles |
|---|---|---|
| Dashboard | Plant-wide operations dashboard (open orders, value, delayed, on hold, dispatched, load by phase, all activity) | Their own department dashboard: awaiting you, delayed, **sent back to you**, on hold, coming to you, done this week; their stages; activity involving them |
| My Work Queue | Delayed and held orders across the plant | Orders at their stages now + orders coming to them |
| All Orders | All orders, can act on any | All orders, **read-only** unless the order is at one of their stages |
| Live Process Flow | Yes | Yes, with their own steps outlined |
| Activity Log | Everything | Their own actions plus anything done at, or sent back to, their stages |
| Department Load, Users & Roles, Reset Demo Data | Yes | Hidden (and blocked if opened directly) |

## Actions on a stage

Whoever owns the order's current stage (or `admin`) can:

- **Mark complete & forward** — moves the order to the next step and department.
- **Put on hold / Release hold** — remark required to hold.
- **Send back to an earlier step** — pick *any* earlier step (defaults to the natural rework step, e.g. PDI → Fabrication) and give a **mandatory reason**. Every step in between is marked "must be redone" on the timeline, and the receiving department sees the order flagged **↩ Sent back** with the reason.

Every action is stamped with the user's name, department and time, and is written to the order history and the Activity Log.

## The 24 tracked steps (taken from the process flow chart)

| Phase (swimlane) | Steps | Owner departments |
|---|---|---|
| Request for Quotation | 1–6: RFQ → technical review → rate check → internal quote → submitted to customer → SO confirmed | Sales, Design, Purchase |
| Design / Sourcing | 7–12: product code & HSN/UOM → BOM → drawing + DXF → BOM review → PPC planning → PO release | Design, PPC, Purchase |
| Processing / QA / Mfg. | 13–19: inward inspection → store → nesting/cutting/bending → fabrication & welding → in-process inspection → final finishing → pre-dispatch inspection | QA, Stores, Production |
| Dispatch / Accounts | 20–24: packing & FG → RFD → stuffing/sealing/dispatch → invoice & packing list → delivered & closed | Stores, Dispatch, Finance |

Default send-back targets match the red reject lines on the chart: step 10 → 9, step 13 → 12, steps 17 and 19 → 16. Any other earlier step can be chosen.

## Suggested 5-minute demo script

1. **Log in as `admin`** (pre-filled). Dashboard shows open orders, order value, delayed count, on-hold count, load by phase and a live activity feed.
2. **Open "Live Process Flow".** The four swimlanes from the chart, with a badge on every node showing how many orders are standing there right now — red badge means an order has blown its SLA. Click any node to list those orders.
3. **Open `SO-2609-013` (Thermax).** Full 24-step timeline: who signed off each step and when, including the earlier QA send-back from step 17 to fabrication. It is sitting at step 19 with Quality.
4. **Log out, log in as `quality`.** The dashboard and "My Work Queue" show only what QA is holding up. Open the same order — the action panel is live: *Mark complete & forward to Stores*, *Put on hold*, or *Send back to an earlier step*.
5. **Send it back to step 16** with a reason. The timeline shows step 16 as current and steps 17–18 as "must be redone".
6. **Log in as `production`.** The dashboard shows **Sent Back To You: 1**; the order carries the reason. Mark step 16 complete — it goes back to QA at step 17.
7. Any other login (e.g. `dispatch` opening a QA-owned step) sees the stage **read-only**, with a note saying which department it is with and which step will come back to them. Shop-floor roles see order value as *Restricted*.
8. **Back as `admin`, open Activity Log** — every completion and send-back, with names, times and reasons.

**Reset Demo Data** (admin only) puts everything back to the starting state. Sample dates are generated relative to the moment of the reset, so **reset before every demo**, otherwise orders age into "Delayed".

## What is real vs. mocked in this POC

**Real:** role-based login/logout with session persistence, per-role pages and dashboards, per-department permissions, the 24-step routing engine, send-back to any earlier step with mandatory reason, hold/release, SLA and delay calculation, full audit trail, live flow board, department load, responsive layout (laptop / tablet / phone).

**Mocked:** data lives in the browser's `localStorage` — updates persist across logins and reloads on that machine but do not sync between devices. Passwords are in the page source (demo only). Nine sample sales orders are seeded. No file uploads, no Excel import, no email.

**For the production build**, the same screens sit on a real backend: replace the `load()` / `save()` pair and the `USERS` array with Firebase Auth + Firestore or your own API — every other function already reads and writes through those two calls. (`fire.js` holds the Firebase web config but is not wired into the page yet.)
