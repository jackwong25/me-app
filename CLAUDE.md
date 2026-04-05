# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**ME App** — A WeChat Mini Program (微信小程序) for philosophical self-reflection. Core features: daily philosophical quotes/questions, AI-powered thought transformation, and dialogue with philosophical mentors.

Tech stack: WeChat Mini Program + WeChat Cloud Development (云开发) + MiniMax AI API.

## Setup & Development

### 1. Import Project
Open WeChat Developer Tools → Import Project → Select the `me-app` folder (not just `miniprogram/`). The `cloudfunctions/` directory must be at the project root.

### 2. Configure Cloud Environment
In `miniprogram/app.js`, update `env` in `wx.cloud.init()` with your cloud environment ID.

### 3. Deploy Cloud Functions
In WeChat Developer Tools, right-click each folder in `cloudfunctions/` and select "上传并部署":
- `cloudfunctions/generateDailyContent`
- `cloudfunctions/getThoughts`
- `cloudfunctions/saveThought`

### 4. Configure AI API
In WeChat Cloud Console → Database, create collection `config` with record:
- `_id`: `ai_config`
- `minimax_api_key`: your API key

### 5. Build & Preview
Click "编译" in WeChat Developer Tools to preview.

## Architecture

```
me-app/
├── miniprogram/              # Frontend (Mini Program)
│   ├── pages/               # Page components
│   │   ├── splash/          # Launch splash screen with ink animation
│   │   ├── index/           # Home - daily quote & question
│   │   ├── write/           # Thought writing / transformation
│   │   └── history/         # Past thoughts archive
│   ├── components/          # Reusable UI components (breath-indicator, etc.)
│   ├── cloudfunctions/      # Cloud functions (run in WeChat cloud)
│   │   ├── generateDailyContent/
│   │   ├── getThoughts/
│   │   └── saveThought/
│   ├── utils/               # Utilities
│   ├── config/              # Configuration
│   └── assets/              # Static resources
└── cloudfunctions/          # Alias to miniprogram/cloudfunctions (for WeChat tools)
```

## Design System

Follow `DESIGN-SPEC-v1.0.md` exactly. Key constraints:

### Colors
| Token | Hex | Usage |
|-------|-----|-------|
| `--ink-black` | `#1a1a1a` | Primary text (never use pure `#000`) |
| `--paper-white` | `#fafaf8` | Background (never use pure `#fff`) |
| `--warm-gray` | `#8c8c7a` | Secondary text |
| `--bamboo` | `#5a7a5a` | Success/positive |
| `--autumn` | `#c4a35a` | Highlight |
| `--cinnabar` | `#b85c5c` | Warning (use sparingly) |

### Typography
- Chinese: Source Han Serif CN (思源宋体)
- English: Playfair Display
- Never use pure black/white for text/background

### Spacing
4px base grid. Common values: 4, 8, 16, 24, 32, 48, 64px.

### Interaction
- Custom navigation with `navigationStyle: custom` (transparent nav bar)
- Swipe gestures: up=history, down=refresh
- Long press on home → triggers thought transformation
- 300ms ease-in-out for page transitions
- Breathing indicator animation: 4s infinite ease-in-out

## Cloud Functions

All cloud functions live in `miniprogram/cloudfunctions/`:
- `generateDailyContent`: Fetches/generates daily quote, question, and card
- `getThoughts`: Retrieves user's past thoughts
- `saveThought`: Saves a transformed thought

AI calls use MiniMax API stored in `config` collection under `ai_config`.

## Data Storage

- **Local**: `wx.getStorageSync()` for user preferences and cached thoughts
- **Cloud**: WeChat Cloud Database
  - `config` collection: AI API keys
  - `thoughts` collection: User's saved/transformed thoughts

## Key Files

- `miniprogram/app.js` — App entry, cloud init, global error handling
- `miniprogram/app.json` — Page routing, custom nav config
- `miniprogram/app.wxss` — Global styles (variables, reset)
- `DESIGN-SPEC-v1.0.md` — Authoritative design specification
- `PRD-v0.2.md` — Product requirements and vision
