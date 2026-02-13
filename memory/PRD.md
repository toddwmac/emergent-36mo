# AI Explosion Storytelling Experience - PRD

## Original Problem Statement
Build a compelling data-driven story that helps people understand the explosive growth of AI. Pay attention to the difficulty of appreciating exponential growth. Contrast AI explosion over the last 36 months with historical rapid tech expansions. Include user adoption data. Goal: help people get a sense of the scale and rate of generative AI model growth.

## Architecture
- **Backend**: FastAPI + MongoDB (seeds data on startup)
- **Frontend**: React + Tailwind + Framer Motion + Recharts
- **Database**: MongoDB with 4 collections (ai_series, adoption, comparisons, user_milestones)

## User Personas
- General public curious about AI's pace
- Business leaders assessing AI impact
- Tech enthusiasts wanting data-backed perspective

## Core Requirements (Static)
- Data-driven narrative from uploaded JSON (MMLU, SWE-bench, costs, params, image gen)
- Historical tech comparison (Printing Press → Generative AI)
- User adoption race chart (ChatGPT 2 months vs Telephone 75 years)
- Exponential growth explainer (rice on chessboard)
- Clean visual storytelling with light animations

## What's Been Implemented (Feb 2026)
- Full 7-section scroll-driven storytelling experience
- Backend API serving all data from MongoDB
- Hero section with animated counters (100x, 142x, 2 mo)
- Exponential growth explainer with rice-on-chessboard visualization
- Capability section: MMLU + SWE-bench bar charts
- Efficiency section: Parameter shrinkage (540B→3.8B) + cost collapse ($20→$0.20) area chart
- Adoption race bar chart (6 technologies)
- User milestone timeline (ChatGPT launch → 600M WAU)
- Historical comparison cards (5 technologies, animated progress bars)
- Future projections + closing statement
- Scroll progress indicator
- Cosmic Data Luxury theme (Syne/Manrope fonts, dark void, neon accents)
- All tests passing (27/27)

## Prioritized Backlog
- P1: Add social sharing capability (share individual stats as images)
- P1: Mobile-optimized horizontal scrolling for race bars
- P2: Add investment/funding data overlay
- P2: Animated number ticker on hero visible before scroll
- P3: Add toggle for "AI vs [specific industry]" comparisons
