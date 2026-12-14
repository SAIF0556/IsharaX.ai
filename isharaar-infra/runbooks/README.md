# Runbooks

Index of operational runbooks for IsharaX.ai. **None are written yet.** Each entry lists what the runbook must cover, taken from the Backend Technical Document. Learner-plane runbooks must be written and rehearsed before any learner root is applied (see `terraform/envs/learner-*/README.md`).

| Runbook | Task | Status | Must cover |
|---|---|---|---|
| Breach notification (DPDP + CERT-In) | BE-SEC.2 | **Not yet written** | See below |
| Restore drill (backups and DR) | BE-OPS.2 | **Not yet written** | See below |
| Backend blackout drill | BE-OPS.4 | **Not yet written** | Quarterly: block every backend domain on pilot devices for a week and confirm the Phase 1–4 metrics hold |

## BE-SEC.2 Breach notification runbook (not yet written)

The timeline starts at T+0, the moment the incident is noticed:

| Clock | Action | Source |
|---|---|---|
| T+0 | Detection. Open the incident, start the clock, preserve logs (180-day in-India ICT logs) | CERT-In Directions, 28 Apr 2022 |
| **T+6h** | **Report to CERT-In** (pre-filled form) | CERT-In Directions: within 6 hours of noticing |
| Without delay | Notify the Data Protection Board of India | DPDP Rules 2025, Rule 7 |
| **Within 72h** | **Detailed report to the Board** | DPDP Rules 2025, Rule 7(2)(b) |
| Without delay | Notify affected parents and adult learners in ISL, Hindi and English | DPDP Rules 2025, Rule 7 |

- **Do NOT** wait for a root-cause analysis before sending the first reports.
- Pre-drafted templates are needed for every notice, in ISL (video), Hindi and English.
- The runbook needs an on-call rota and escalation contacts, including the Privacy Lead and counsel.
- Scope: learner-data plane incidents. A content-plane incident also goes through this runbook if there is any chance learner data was involved. By design (ADR-0001) there should be none.

## BE-OPS.2 Restore drill (not yet written)

- Learner DB: PITR of 7–14 days, plus a daily logical backup to a second Indian region. **RPO 1 h, RTO 8 h.** Supabase lists only one Indian region, so the backup target is a verification item in the repo `README.md`.
- Content plane: rebuildable from masters (`isharaar-media-masters-<env>`) and the content DB.
- Drill every quarter. Record the measured RPO/RTO and any gaps.
