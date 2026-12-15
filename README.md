# Riverbit — Crypto Derivatives Trading Terminal

**Live Demo:** [https://riverbit-three.vercel.app](https://riverbit-three.vercel.app)  
**Design System (Figma):** [Riverbit Design System & UI Architecture](https://www.figma.com/design/Fnj09LqMN5ZPiTuX0K03AE/Riverbit-%E2%80%94-Design-System---UI-Architecture?node-id=36-284&t=29B2RQAdpQX3kVZI-1)

## Overview
Riverbit is a decentralized crypto derivatives trading interface designed and built from scratch in two months. As the sole **Product Designer & Frontend UI Engineer**, I owned the end-to-end UX architecture, visual design system, and frontend implementation—translating complex order book, leverage, and risk management workflows into a responsive trading terminal.

## Design System & Token Architecture
* **Semantic Token Layer:** Reverse-engineered and standardized hardcoded surface (`#0D1117`, `#161B22`), border (`#30363D`), typography, and trading semantic colors (`#2DA44E` / `#F85149`) into structured Figma Variables.
* **Component & Pattern Library:** Organized across Foundations, Atomic Primitives, Composite Modals, Full Trading Screens, and End-to-End User Journeys in Figma.

## Core Features & Architecture
* **Trading Terminal & Order Execution:** Real-time market/limit order placement, position management, and interactive TP/SL (Take Profit / Stop Loss) configuration modals.
* **Risk & Margin Controls:** Dedicated flows for adjusting leverage, margin allocation, and commission tiers with clear visual feedback.
* **Liquidity & Portfolio Views:** Interfaces for RiverPool liquidity provisioning, asset tracking, referral dashboards, and announcement feeds.
* **Responsive Frontend:** Built with **React**, **TypeScript**, and **Tailwind CSS**, featuring modular modal components, adaptive mobile navigation, and unified iconography (`lucide-react`).

## Local Development

```bash
npm install
npm run dev
