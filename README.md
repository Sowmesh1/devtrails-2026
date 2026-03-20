# 🛡️ GigShield — AI-Powered Parametric Income Insurance for Food Delivery Partners

> **Guidewire DEVTrails 2026 | Phase 1 Submission**
> Protecting the earnings of Zomato & Swiggy delivery partners from uncontrollable external disruptions — automatically, instantly, and without paperwork.

---

## 📌 Table of Contents
1. [Problem Context & Persona](#1-problem-context--persona)
2. [Our Solution](#2-our-solution)
3. [Persona-Based Scenarios & Workflow](#3-persona-based-scenarios--workflow)
4. [Weekly Premium Model](#4-weekly-premium-model)
5. [Parametric Triggers](#5-parametric-triggers)
6. [AI/ML Integration Plan](#6-aiml-integration-plan)
7. [Fraud Detection Architecture](#7-fraud-detection-architecture)
8. [Tech Stack & Architecture](#8-tech-stack--architecture)
9. [Platform Justification (Web)](#9-platform-justification-web)

---

## 1. Problem Context & Persona

### Who We're Building For
 **This is an example , not resembling any real person **
**Persona: Ravi, 28, Zomato Delivery Partner, Chennai**

- Works 10–12 hours/day, 6 days a week
- Average weekly earnings: ₹4,500–₹6,000
- Operates primarily in zones prone to monsoon flooding (Velachery, Tambaram)
- Has no savings buffer — a single bad week cascades into rent arrears
- Does not own a smartphone-native insurance app; uses WhatsApp and Chrome on Android

### The Precise Gap We're Addressing

Food delivery workers on Zomato/Swiggy are uniquely exposed to income shocks that are:

- **Sudden**: A Red Alert issued at 10am can wipe out an entire shift without warning
- **Unclaimable**: No employer relationship means no HR, no leave policy, no fallback
- **Frequent**: Chennai alone averages 40+ high-disruption weather days annually (IMD data)
- **Invisible to financial systems**: No claim filed = no protection triggered

Existing insurance products require proof, delay payouts by days/weeks, and are structured around monthly premiums that gig workers cannot plan for. We fix all three.

---

## 2. Our Solution

**GigShield** is a parametric income insurance platform for food delivery partners. Coverage is triggered not by a filed claim but by verified external conditions — the moment a disruption threshold is crossed, the system initiates payout automatically.

### Core Value Proposition

| Traditional Insurance | GigShield |
|---|---|
| File a claim → wait 3–7 days | No claim needed → payout in <2 hours |
| Monthly premium (₹200–500/month) | Weekly micro-premium (₹35–80/week) |
| Employment-based eligibility | Earnings-based eligibility |
| Generic coverage | Hyper-local, persona-specific triggers |
| Manual fraud review | AI anomaly detection, real-time |

### What We Insure (Strictly)
✅ Lost earnings/hours due to verified external disruptions
✅ Income shortfall below a worker's established baseline

### What We Explicitly Exclude
❌ Health, life, accidents
❌ Vehicle damage or repairs
❌ Self-caused income loss (worker going offline voluntarily)

---

## 3. Persona-Based Scenarios & Workflow

### Scenario A: Heavy Rain Alert (Environmental Trigger)

> *It's a Tuesday afternoon in Chennai. IMD issues a Red Alert — rainfall >64.5mm in 3 hours. Zomato shuts down delivery operations in Zone 3.*

1. GigShield's weather monitor detects Red Alert via IMD/OpenWeatherMap API
2. Platform API confirms Ravi was active (logged in, accepted ≥1 order in prior 2 hours)
3. System calculates Ravi's baseline daily earning (rolling 8-week average)
4. Disruption duration is tracked (platform downtime or rainfall persistence)
5. Income shortfall is computed: `(hours lost) × (hourly baseline rate)`
6. Fraud check: GPS confirms Ravi was in the affected zone; no duplicate claim exists
7. Payout of ₹320 initiated via UPI within 90 minutes. Ravi gets a WhatsApp notification.

---

### Scenario B: Local Strike / Curfew (Social Trigger)

> *A sudden strike is called in North Chennai. Ravi's pickup zone is inaccessible from 7am–2pm.*

1. GigShield detects the event via civic alert APIs + cross-validates with Zomato order drop data (significant drop in orders from affected pin codes = proxy signal)
2. Ravi's GPS confirms he is in or near the affected zone
3. Platform online-status confirms he was logged in but received 0 orders during the window
4. Payout calculated for 7 hours of lost income
5. Fraud engine checks: is this a claimed disruption day consistent with historical patterns? Was Ravi's GPS actually stationary or mobile?
6. Payout processed.

---

### Scenario C: Extreme Heat (Environmental Trigger)

> *Peak summer — IMD issues a heat advisory: 42°C+ for 3 consecutive days in Hyderabad. Platform shows 35% drop in orders 12–4pm.*

1. Heat index threshold crossed (configurable per city)
2. Platform order data shows significant demand drop during advisory window
3. Workers who were active before the advisory window are eligible for partial compensation
4. Payout = (missed peak-hour earnings) × (heat disruption factor, 0.4–0.8)

---

### Application Workflow (User Journey)

```
[Onboarding]
Worker signs up → Verifies platform identity (Zomato/Swiggy Partner ID)
→ Links UPI ID → AI baseline profiling (earning history pulled from platform API)
→ Assigned weekly premium tier → Policy activated

[Weekly Cycle]
Every Monday: Premium auto-deducted (₹35–80 based on risk tier)
→ Coverage active for 7 days
→ Real-time trigger monitoring runs 24/7

[Disruption Event]
External API threshold crossed
→ Eligibility check (was worker active? in affected zone?)
→ Fraud engine validation
→ Auto-claim initiated (zero worker action required)
→ UPI payout within 90 minutes
→ WhatsApp/SMS notification sent

[Dashboard]
Worker views: earnings protected, payout history, active coverage status
Admin views: active claims, loss ratio, fraud flags, zone-level disruption map
```

---

## 4. Weekly Premium Model

### Premium Calculation Formula

```
Weekly Premium = Base Rate × Risk Multiplier × Coverage Tier

Base Rate        = ₹40/week (standard floor)
Risk Multiplier  = f(zone flood history, city weather volatility, seasonal index)
Coverage Tier    = Worker's average weekly earnings bracket
```

### Premium Tiers

| Tier | Avg Weekly Earnings | Weekly Premium | Max Weekly Payout |
|------|--------------------|-----------------|--------------------|
| Bronze | ₹2,000–3,500 | ₹35 | ₹1,500 |
| Silver | ₹3,500–5,500 | ₹55 | ₹2,500 |
| Gold | ₹5,500–8,000 | ₹80 | ₹3,800 |

### Dynamic Pricing Adjustments (AI-driven)

- **Zone Safety Discount**: Workers operating in historically low-disruption zones get up to ₹10/week discount
- **Seasonal Surcharge**: During monsoon months (June–Sept), premiums increase 15–25% to reflect elevated risk
- **Loyalty Discount**: Workers with 12+ weeks of continuous coverage and zero fraudulent claims get 8% discount
- **New Worker Rate**: First 4 weeks capped at Bronze tier regardless of earnings (limited history = limited baseline accuracy)

### Premium Deduction Mechanism

Premiums are deducted automatically every Monday via UPI auto-debit (UPI AutoPay mandate). Workers opt in once during onboarding. No manual action needed each week — the friction of paying is eliminated.

---

## 5. Parametric Triggers

Unlike traditional insurance where a human judges the claim, our triggers are **objective data conditions**. When a threshold is crossed, the system acts — no adjuster, no waiting.

### Trigger Matrix

| Trigger | Data Source | Threshold | Validation |
|---------|------------|-----------|------------|
| Heavy Rainfall | IMD API + OpenWeatherMap | >35mm/3hrs (Yellow Alert) or >64.5mm/3hrs (Red Alert) | GPS zone match + platform activity drop |
| Flood / Waterlogging | IMD + Civic Flood Alert APIs | Official flood advisory issued for operational zone | GPS confirms worker in zone |
| Extreme Heat | IMD Heat Index API | Heat Index >42°C for ≥2 hrs during peak hours (11am–4pm) | Order volume drop >30% in zone |
| Severe Air Pollution | CPCB AQI API | AQI >300 (Hazardous) in operational city | Worker was active pre-event |
| Platform Outage | Zomato/Swiggy API status + simulated webhook | Platform returns error / order count drops to 0 for ≥45 mins | Worker was online at outage start |
| Civic Disruption (Bandh/Curfew) | News API (EventRegistry) + police advisory feeds | Official advisory + order drop >50% in affected pin codes | GPS + order activity validation |

### Trigger Logic (Pseudocode)

```python
def evaluate_trigger(worker_id, event):
    worker = get_worker_profile(worker_id)

    # Was worker active during the disruption window?
    if not worker.was_active_before_event(event.start_time, window_minutes=30):
        return TriggerResult.INELIGIBLE

    # Is worker's GPS in the affected zone?
    if not event.zone.contains(worker.last_known_location):
        return TriggerResult.INELIGIBLE

    # Calculate income shortfall
    baseline_hourly = worker.rolling_8week_hourly_avg()
    hours_lost = calculate_disruption_duration(event, worker)
    shortfall = baseline_hourly * hours_lost * event.severity_factor

    # Fraud check
    fraud_score = fraud_engine.score(worker_id, event, shortfall)
    if fraud_score > FRAUD_THRESHOLD:
        return TriggerResult.FLAG_FOR_REVIEW

    return TriggerResult.APPROVE(payout_amount=min(shortfall, worker.policy.max_weekly_payout))
```

---

## 6. AI/ML Integration Plan

### Module 1: Dynamic Premium Pricing Model

**Goal**: Set a weekly premium that is actuarially sound per worker, not one-size-fits-all.

**Approach**: Gradient Boosted Regression (XGBoost)

**Features**:
- Worker's operational zone(s) — historical disruption frequency per pin code
- City + seasonal index (monsoon vs summer vs winter)
- Worker tenure and earnings stability (variance in weekly earnings)
- Claim history (if returning user)
- Rolling city-level weather risk score (updated weekly from forecast data)

**Output**: `predicted_risk_score (0–1)` → mapped to premium multiplier (0.8x–1.4x base)

**Training Data**: Synthetic dataset (Phase 1) → real platform data (Phase 3 if API partnership established)

---

### Module 2: Income Baseline Estimator

**Goal**: Establish each worker's "normal" weekly earnings to accurately calculate shortfall.

**Approach**: Time-series smoothing (Exponential Weighted Moving Average over 8 weeks) + hourly breakdown by day-of-week

**Why this matters**: A Tuesday afternoon downpour affects earnings differently than a Sunday morning one. The model tracks hourly baselines per day slot, not just weekly totals.

**Output**: `baseline_hourly_earnings[day][hour]` → used in payout calculation

---

### Module 3: Fraud Detection Engine

**Goal**: Catch false positives — workers claiming disruption payouts when they were not actually active or affected.

**Approach**: Isolation Forest (unsupervised anomaly detection) + rule-based hard filters

**Features**:
- GPS trajectory during claimed disruption window (was worker stationary? at home?)
- Platform activity log (orders accepted/rejected in prior 2 hours)
- Claim frequency vs historical disruption frequency in zone
- Earnings drop pattern: does it match similar workers in same zone?
- Device fingerprinting: same device filing multiple claims for different workers

**Fraud Flags**:

| Flag | Description | Action |
|------|-------------|--------|
| GPS Mismatch | Worker's location not in affected zone | Auto-reject |
| Inactivity Prior | Worker was offline 2+ hours before disruption | Flag for review |
| Duplicate Device | Same device linked to multiple policy IDs | Freeze + manual review |
| Anomalous Claim Pattern | Worker claims 5x more than zone average | Soft hold + review |
| Weather Inconsistency | Claimed weather event not confirmed by ≥2 sources | Auto-reject |

---

## 7. Fraud Detection Architecture

```
                    ┌─────────────────────────┐
                    │   Disruption Event API   │
                    └────────────┬────────────┘
                                 │
                    ┌────────────▼────────────┐
                    │   Eligibility Engine     │
                    │  (zone match, activity)  │
                    └────────────┬────────────┘
                                 │
                    ┌────────────▼────────────┐
                    │    Fraud Scoring Engine  │
                    │  Isolation Forest Model  │
                    │  + Rule-Based Layer      │
                    └──────┬──────────┬───────┘
                           │          │
               ┌───────────▼──┐  ┌───▼────────────┐
               │  Score < 0.4  │  │  Score > 0.4   │
               │  AUTO-APPROVE │  │  FLAG / REJECT  │
               └───────────────┘  └────────────────┘
```

**Data sources for fraud validation**:
- GPS location logs (stored per session)
- Platform API: order accept/reject logs
- IMD/CPCB: third-party event verification
- Historical claim database: pattern matching

---

## 8. Tech Stack & Architecture

### System Architecture

```
┌─────────────────────────────────────────────────────┐
│                   FRONTEND (React.js)                │
│  Worker Dashboard | Admin Dashboard | Onboarding UI  │
└────────────────────────┬────────────────────────────┘
                         │ REST API / WebSocket
┌────────────────────────▼────────────────────────────┐
│              BACKEND (Node.js + Express)              │
│  Auth | Policy Engine | Payout Engine | Notif Service │
└──────┬──────────────────────┬──────────────────────┬─┘
       │                      │                      │
┌──────▼──────┐   ┌───────────▼────────┐   ┌────────▼──────┐
│  PostgreSQL  │   │  Python ML Service │   │  Redis Cache  │
│  (Policies, │   │  (FastAPI)         │   │  (sessions,   │
│  Claims, DB) │   │  Premium | Fraud   │   │   rate limits)│
└─────────────┘   └────────────────────┘   └───────────────┘
       │
┌──────▼──────────────────────────────────────────────┐
│                   EXTERNAL INTEGRATIONS              │
│  IMD Weather API | CPCB AQI | OpenWeatherMap         │
│  Zomato/Swiggy API (mock) | Razorpay (sandbox)       │
│  UPI AutoPay | SMS/WhatsApp (Twilio/MSG91)            │
└─────────────────────────────────────────────────────┘
```

## 9. Platform Justification (Web)

We chose a **web application** over a standalone mobile app for Phase 1 for the following reasons:

**Accessibility**: Delivery partners use a wide variety of Android devices — many mid-range or older. A Progressive Web App (PWA) built on React runs on any browser without app store installation, reaching workers immediately.

**Admin functionality**: The insurer-side analytics dashboard (loss ratios, fraud flags, predictive alerts) is best served on a large screen. A web platform serves both worker and admin personas in a single codebase.

*Built for Guidewire DEVTrails 2026 hacathon
