# GXBank Youth Resilience Challenge
## Prototype Implementation Plan
### Solution: **GX Habit** — AI-Powered Financial Resilience Companion

---

## 1. Executive Summary

**GX Habit** is a mobile-first feature layer built on top of GXBank's existing platform, designed to transform passive banking into an active, behaviour-shaping financial resilience engine for Malaysian tertiary students and fresh graduates (ages 18–27).

Rather than simply displaying financial data, GX Habit leverages AI-driven nudges, automated savings triggers, and gamified accountability loops to make financially sound behaviour the path of least resistance for young users.

**Prototype Deliverable:** A functional mobile web application (React/PWA) demonstrating core user flows, integrated with mock AI coaching responses via the Anthropic Claude API, simulating real-time personalised financial guidance.

---

## 2. Problem Analysis

### Root Causes of Youth Financial Vulnerability

| Factor | Impact |
|---|---|
| Irregular income (part-time, internship) | Irregular savings behaviour |
| BNPL & credit card accessibility | Early debt accumulation |
| Lack of financial literacy | Poor planning, reactive spending |
| Passive banking UX | No proactive guidance |
| Social spending pressure | Peer-influenced overspending |

### Behavioural Economics Insight
Young users don't fail to save because they lack information — they fail because the **default path** leads to spending. GX Habit changes the default.

---

## 3. Solution Concept: GX Habit

### Core Philosophy
> **"Make the right financial choice the easiest choice."**
> Every feature is designed to reduce the cognitive load of being financially responsible.

### Solution Pillars

#### Pillar 1 — AutoShield (Automated Savings Engine)
Removes willpower from the equation by automating micro-savings decisions.
- **Round-Up Savings:** Every transaction rounds up to the nearest RM 1/5/10 (user-configurable), depositing the difference into a locked Goal Pocket
- **Salary Trigger:** Upon salary credit detection, automatically allocates a pre-set percentage (e.g., 10–20%) into savings before the user can spend it
- **Subscription Watchdog:** Detects recurring charges and flags forgotten subscriptions for review

#### Pillar 2 — AI Coach (Personalised Financial Guidance)
An AI assistant embedded in the app that moves beyond dashboards into conversational, context-aware advice.
- Analyses 90-day spending history to identify patterns and risk signals
- Delivers weekly "Financial Health Briefings" with one prioritised action
- Responds to natural language questions (e.g., "Can I afford a trip next month?")
- Adjusts tone based on financial health score (encouraging vs. urgent)

#### Pillar 3 — Habit Streaks (Gamification Layer)
Applies proven habit-formation psychology to financial behaviours.
- **Daily Streaks:** Logging under-budget days, staying within a category limit
- **Milestone Badges:** "First RM500 saved", "30-day no-impulsive-spend streak"
- **Monthly Challenges:** "Makan Jimat Challenge" — spend less than RM X on food this month
- **Financial Health Score (FHS):** A single composite score (0–100) giving users a clear sense of progress

#### Pillar 4 — Squad Goals (Social Accountability)
Harnesses peer pressure as a positive force.
- Create or join a Savings Squad with up to 5 friends
- Each member sees anonymised progress on a shared goal (e.g., "Trip to Japan Fund")
- Squad milestones trigger group celebrations/notifications
- Optional: share streak badges to social media

---

## 4. Technical Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    CLIENT LAYER (PWA/React)                 │
│  Dashboard │ AI Chat │ AutoShield │ Streaks │ Squad Goals   │
└──────────────────────┬──────────────────────────────────────┘
                       │ HTTPS / REST
┌──────────────────────▼──────────────────────────────────────┐
│                    API GATEWAY (Node.js/Express)            │
│   Auth Middleware │ Rate Limiting │ Request Routing         │
└────┬──────────────┬──────────────┬───────────────┬──────────┘
     │              │              │               │
┌────▼────┐  ┌──────▼──────┐ ┌────▼────┐  ┌──────▼──────┐
│ User    │  │ Transaction  │ │ AI      │  │ Gamification│
│ Service │  │ Analyser     │ │ Coach   │  │ Engine      │
│         │  │ Service      │ │ Service │  │ Service     │
└────┬────┘  └──────┬───────┘ └────┬────┘  └──────┬──────┘
     │              │              │               │
┌────▼──────────────▼──────────────▼───────────────▼──────────┐
│                     DATABASE LAYER                          │
│  PostgreSQL (users, accounts) │ Redis (sessions, streaks)  │
└──────────────────────────────────────────────────────────────┘
                               │
                    ┌──────────▼──────────┐
                    │  Anthropic Claude   │
                    │  API (AI Coach)     │
                    └─────────────────────┘
```

### Data Flow: AI Coach
1. User submits a query ("Can I afford to eat out this week?")
2. Transaction Analyser Service retrieves last 30 days of categorised spending
3. AI Coach Service constructs a structured prompt with spending context + user goal
4. Claude API generates a personalised, actionable response
5. Response is streamed back to the user in the chat UI

---

## 5. Feature Specifications (Prototype Scope)

### 5.1 Onboarding Flow
| Screen | Description |
|---|---|
| Welcome | Value proposition, "Set up in 3 minutes" |
| Profile Setup | Name, monthly income range, primary financial goal |
| AutoShield Config | Round-up amount, salary allocation % |
| First AI Briefing | Simulated insight based on onboarding inputs |

### 5.2 Main Dashboard
- Financial Health Score (animated ring, 0–100)
- Current streak count + streak type icon
- AutoShield: amount saved this month
- Quick-action buttons: "Ask AI Coach", "View Challenges", "Squad"
- Spending pulse chart (weekly bar chart, colour-coded by health)

### 5.3 AI Coach Chat
- Conversational UI (chat bubbles)
- Pre-seeded quick questions ("How am I doing?", "How do I save faster?")
- Powered by Claude API with transaction context injected into system prompt
- Typing indicator, streaming response display

### 5.4 AutoShield Panel
- Toggle round-up savings on/off
- Goal Pockets list (e.g., Emergency Fund, Travel, MacBook)
- Round-up history feed
- Salary trigger configuration

### 5.5 Habit Streaks & Challenges
- Active streak display with animated flame icon
- Monthly challenge card with progress bar
- Badge collection (earned / locked)
- Challenge leaderboard (within Squad)

### 5.6 Squad Goals
- Create squad / join via invite code
- Shared goal progress bar
- Member list (avatars, anonymised contributions)
- Group milestone notification simulation

---

## 6. Development Phases & Timeline

### Phase 0 — Discovery & Design (Days 1–3)
**Goal:** Lock down UX flows, visual system, and data model.

- [ ] User journey mapping (onboarding → daily use → milestone)
- [ ] Wireframes for all 6 feature screens (Figma or hand-drawn)
- [ ] Design system: colour palette, typography, component library
- [ ] Mock data generation (12 months of simulated transactions)
- [ ] Define AI prompt templates for each coach scenario

**Deliverable:** Figma wireframes + design tokens

---

### Phase 1 — Foundation (Days 4–6)
**Goal:** Scaffold the project, routing, and mock data layer.

- [ ] Initialise React (Vite) PWA project
- [ ] Set up React Router with all screen routes
- [ ] Build reusable component library (Button, Card, ProgressRing, Badge, ChatBubble)
- [ ] Integrate Google Fonts + Tailwind CSS
- [ ] Create mock data service (JSON-based simulated transaction history)
- [ ] Set up state management (Zustand or React Context)
- [ ] Node.js/Express backend scaffold with basic auth (JWT)

**Deliverable:** Running app skeleton with all routes navigable

---

### Phase 2 — Core Features (Days 7–12)
**Goal:** Build and connect all primary feature screens.

**Week 1 (Days 7–9) — Dashboard + AI Coach**
- [ ] Dashboard: FHS ring animation, streak counter, spending pulse chart (Recharts)
- [ ] AI Coach: Chat UI with streaming response
- [ ] Connect to Claude API with spending context injection
- [ ] Test 5 coach conversation scenarios

**Week 2 (Days 10–12) — AutoShield + Streaks + Squad**
- [ ] AutoShield panel with toggle, goal pockets UI
- [ ] Streak engine: calculate active streak from mock data
- [ ] Challenge cards with progress bars
- [ ] Badge system (display earned/locked states)
- [ ] Squad view: shared goal, member progress bars

**Deliverable:** All 6 screens functional with mock data

---

### Phase 3 — Polish & Integration (Days 13–16)
**Goal:** Elevate UX, integrate transitions, finalize AI prompt quality.

- [ ] Page transition animations (Framer Motion)
- [ ] Micro-interactions: streak flame pulse, FHS score count-up, badge unlock animation
- [ ] Toast notification system (nudge simulations)
- [ ] AI prompt refinement — A/B test 3 system prompt variants for coach quality
- [ ] PWA configuration (manifest, service worker for offline support)
- [ ] Responsive testing across iOS Safari / Android Chrome
- [ ] Accessibility audit (contrast ratios, keyboard nav, ARIA labels)

**Deliverable:** Polished, demo-ready prototype

---

### Phase 4 — Testing & Demo Prep (Days 17–20)
**Goal:** Validate prototype, prepare presentation materials.

- [ ] Usability testing with 5 target users (students/fresh grads)
- [ ] Bug fixing & performance optimisation (Lighthouse score ≥ 85)
- [ ] Record walkthrough demo video (2 min)
- [ ] Prepare pitch deck (problem → solution → demo → impact metrics)
- [ ] Simulate "live demo" flow: specific scenario end-to-end

**Deliverable:** Deployed prototype (Vercel) + pitch deck + demo video

---

## 7. Technology Stack

### Frontend
| Layer | Technology | Rationale |
|---|---|---|
| Framework | React 18 + Vite | Fast HMR, wide ecosystem |
| Routing | React Router v6 | Industry standard SPA routing |
| State | Zustand | Lightweight, minimal boilerplate |
| Styling | Tailwind CSS | Rapid utility-first styling |
| Charts | Recharts | Composable, React-native charts |
| Animation | Framer Motion | Production-grade motion library |
| PWA | Vite PWA Plugin | Service worker + manifest |

### Backend
| Layer | Technology | Rationale |
|---|---|---|
| Runtime | Node.js + Express | Lightweight REST API |
| Auth | JWT + bcrypt | Stateless auth for prototype |
| Database | PostgreSQL (Supabase) | Managed, free tier for prototype |
| Cache | Redis (Upstash) | Session management, streak data |
| AI | Anthropic Claude API | Core AI Coach intelligence |

### DevOps & Tooling
| Tool | Purpose |
|---|---|
| Vercel | Frontend deployment (CI/CD) |
| Railway | Backend deployment |
| GitHub | Version control |
| Figma | UI design & prototyping |
| Postman | API testing |

---

## 8. AI Coach — Prompt Engineering Strategy

### System Prompt Template
```
You are GX Coach, a friendly and direct financial advisor embedded in GXBank's app.
You speak to Malaysian youth (18–27) in a warm, encouraging tone — like a smart older sibling who knows finance.

User Profile:
- Monthly income: {income_range}
- Primary goal: {primary_goal}
- Financial Health Score: {fhs_score}/100
- Active streak: {streak_count} days

Spending Summary (Last 30 Days):
- Total spent: RM {total_spent} of RM {budget} budget
- Top categories: {top_categories}
- Flagged behaviours: {flags}

Rules:
1. Always give ONE specific, actionable recommendation
2. Never lecture — encourage
3. Reference their actual data in every response
4. Keep responses under 120 words
5. If FHS < 40, gently increase urgency
```

### Coached Scenarios (Prototype)
| Trigger | AI Response Type |
|---|---|
| User asks "How am I doing?" | Weekly health briefing with FHS trend |
| Budget exceeded in a category | Spending alert with reallocation suggestion |
| Streak milestone reached | Celebration + next-level challenge |
| Salary credited | AutoShield trigger summary |
| User asks "Can I afford X?" | Forward-looking projection based on spending velocity |

---

## 9. Gamification Design

### Financial Health Score (FHS) Calculation
```
FHS = (
  Savings Rate Score × 0.35 +
  Budget Adherence Score × 0.30 +
  Streak Score × 0.20 +
  Debt-to-Income Score × 0.15
) × 100
```

### Streak Types
| Streak | Trigger | Icon |
|---|---|---|
| Budget Guardian | 7 days under monthly budget pace | 🛡️ |
| Savings Spark | 3 consecutive days with round-up triggered | ✨ |
| No Splurge | 14 days with no impulse category spend > RM 50 | 🔒 |
| AutoPilot | 30 days AutoShield active continuously | 🤖 |

### Badge Progression
**Tier 1 (Starter):** First RM 100 saved, First streak completed, First Squad joined
**Tier 2 (Builder):** RM 1,000 saved, 30-day streak, Monthly challenge complete
**Tier 3 (Champion):** RM 5,000 saved, 90-day streak, Squad goal achieved

---

## 10. Risk Management

| Risk | Likelihood | Mitigation |
|---|---|---|
| Claude API latency in demo | Medium | Pre-cache AI responses for demo scenarios |
| Mock data looks unrealistic | Low | Use statistically validated Malaysian youth spending benchmarks |
| Feature scope creep | High | Strict MVP boundary — prototype ≠ production |
| Poor UX on Android | Medium | Test early on Chrome Android, use system fonts as fallback |
| Judges question AI accuracy | Medium | Frame as advisory, not prescriptive; add disclaimer |

---

## 11. Success Metrics (Prototype Validation)

### Usability Metrics (User Testing)
- Task completion rate ≥ 80% for onboarding flow
- Time-to-first-AI-response ≤ 5 seconds
- Users correctly identify their FHS score without assistance: ≥ 90%

### Engagement Indicators (Simulated)
- Average session depth: ≥ 4 screens visited per session
- AI Coach interaction rate: ≥ 60% of users ask at least one question
- AutoShield activation rate: ≥ 70% during onboarding

### Business Impact Projections (For Pitch)
- Target: 2.1M Malaysian tertiary students and fresh graduates
- If 10% adoption: ~210,000 active users with AutoShield enabled
- Avg round-up saving: RM 80/month → RM 16.8M/month AUM from deposits alone
- Reduction in early debt: projected 25% reduction in overdraft usage (based on comparable fintech studies)

---

## 12. Prototype Demo Flow (Recommended Sequence)

1. **Open app** → Welcome screen → Quick onboarding (1 min)
2. **Dashboard** → Show FHS score animating up, active streak, AutoShield total
3. **AI Coach** → Type "How am I doing this month?" → Watch streaming response
4. **AutoShield** → Show round-up history, toggle salary trigger
5. **Challenges** → Show active challenge, click to earn a badge (animated)
6. **Squad** → Show shared travel goal, member progress
7. **Closing hook** → FHS score improved 8 points in demo session

---

## 13. Repository Structure

```
gx-habit/
├── client/                    # React frontend
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   ├── pages/             # Screen-level components
│   │   ├── store/             # Zustand state slices
│   │   ├── services/          # API call functions
│   │   ├── data/              # Mock transaction data
│   │   └── utils/             # FHS calculator, streak engine
│   ├── public/
│   └── vite.config.js
├── server/                    # Node.js backend
│   ├── routes/
│   │   ├── auth.js
│   │   ├── transactions.js
│   │   ├── coach.js           # Claude API integration
│   │   └── gamification.js
│   ├── middleware/
│   ├── models/
│   └── index.js
├── docs/
│   ├── wireframes/
│   └── prompt-templates/
└── README.md
```

---

*Implementation Plan v1.0 | GX Habit | GXBank Youth Resilience Challenge*
