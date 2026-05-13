

# PRD

## AI-Assisted Personalized Investment Insights Platform

---

## 1. Problem Statement

Clients receive generic advice or delayed insights.
RMs cannot proactively monitor every portfolio.
Manual analysis does not scale.

This leads to:

* Missed rebalancing opportunities
* Misalignment with risk profiles
* Reduced engagement and AUM stickiness

---

## 2. Product Vision

Provide **timely, explainable, and non-intrusive investment insights** that:

* Assist clients in understanding their portfolios
* Support RMs with data-driven talking points
* Never auto-execute or override human judgment

AI acts as a **decision-support layer**, not an authority.

---

## 3. Goals & Non-Goals

### Goals

* Increase portfolio awareness and engagement
* Improve RM productivity
* Reduce mis-selling and suitability issues
* Maintain regulatory safety

### Non-Goals

* Stock picking
* Auto trading
* Predictive return guarantees
* Replacing human advisors

---

## 4. Target Users

### Primary

* Retail investors
* HNI / PMS clients

### Secondary

* Relationship Managers
* Compliance team (audit visibility)

---

## 5. User Stories

### Client

* As a client, I want to understand **why** my portfolio risk changed.
* As a client, I want options, not commands.
* As a client, I want to consult my RM before acting.

### RM

* As an RM, I want prioritized insights for my clients.
* As an RM, I want AI-generated summaries I can approve or modify.

### Compliance

* As compliance, I want a full audit trail of AI insights.
* As compliance, I want no execution without human approval.

---

## 6. Core Features (MVP)

### 6.1 Portfolio Insight Engine

Generates insights across:

* Risk alignment
* Sector concentration
* Market-cap imbalance
* Performance vs benchmark
* Fund overlap
* Tax efficiency

Insights are **descriptive**, not predictive.

---

### 6.2 Explainability Layer (Mandatory)

Each insight must include:

* Reason for alert
* Data points used
* Comparison with past state
* Confidence level (low / medium / high)

No black-box outputs.

---

### 6.3 Human Override System

#### RM Controls

* Approve insight
* Edit explanation text
* Suppress insight
* Add personal note

#### Client Controls

* View insight
* Acknowledge
* Dismiss
* Request RM call

AI **cannot bypass** this layer.

---

### 6.4 Insight Delivery Channels

* Mobile app dashboard
* Email (weekly digest)
* RM-shared link

No push notifications by default.

---

## 7. Insight Structure (Strict Template)

1. **Headline**
   Simple, neutral, factual

2. **Why This Matters**
   One short paragraph

3. **What Changed**
   Before vs after comparison

4. **Possible Actions**
   2–3 options, optional

5. **Disclaimer**
   Informational, non-advisory

---

## 8. Functional Requirements

### Data Inputs

* Portfolio holdings
* Transaction history
* Risk profile
* Market data
* Benchmark data

### Processing

* Daily portfolio scan
* Weekly insight generation
* Threshold-based alerting

### Output

* Structured insight objects
* Human-readable explanations

---

## 9. Non-Functional Requirements

### Performance

* Insight generation < 2 seconds per portfolio

### Security

* Client data isolation
* No data sent to public LLMs
* Encrypted storage

### Availability

* 99.9% uptime for insight delivery

---

## 10. Compliance & Regulatory Requirements

* No auto-execution
* No return guarantees
* All insights logged
* Full traceability of AI decisions
* Clear separation between insight and trade flow

Designed for SEBI audits.

---

## 11. AI Architecture (High Level)

* Rule-based checks for compliance-critical logic
* ML models for pattern detection
* LLM for explanation generation
* Confidence scoring on every output

AI suggestions must pass:

1. Rule validation
2. RM approval (configurable)
3. Compliance logging

---

## 12. Success Metrics (KPIs)

### Primary

* Insight open rate
* RM follow-up actions
* Portfolio review frequency

### Secondary

* Client retention
* AUM growth
* Reduction in suitability complaints

---

## 13. Rollout Plan

### Phase 1 (Internal Pilot)

* RMs only
* No client visibility

### Phase 2 (Limited Client Rollout)

* Opt-in clients
* Weekly insights only

### Phase 3 (Full Rollout)

* Default enabled
* Custom frequency controls

---

## 14. Risks & Mitigations

### Risk: Over-alerting

Mitigation: Hard cap on insights per week

### Risk: Client misinterprets insight as advice

Mitigation: Language control + disclaimers

### Risk: RM distrusts AI

Mitigation: Full override and edit rights

---

## 15. Out of Scope (Explicit)

* Intraday signals
* Options strategies
* Fully automated portfolios
* Social trading features

---

## Final Note

If this product succeeds, it becomes:

* A trust multiplier
* An RM force multiplier
* A long-term AUM retention engine

If shortcuts are taken on explainability or control, it will fail.

