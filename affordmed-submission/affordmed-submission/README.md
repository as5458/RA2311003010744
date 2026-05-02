# Campus Notification Platform

Submission for Campus Hiring Evaluation — Frontend Track (also includes Stage 1 backend script).

## Repository structure
```
.
├── logging_middleware/         # Reusable logging package (TypeScript)
├── notification_app_be/        # Stage 1: priority inbox (top-N) script
├── notification_app_fe/        # Stage 2: React + Material UI app
├── notification_system_design.md
├── setup/                      # Registration + token helpers
└── .gitignore
```

## Order to run

### 1. One-time registration (gets clientID / clientSecret)
```
cd setup
# edit register.js with your details first
node register.js
# SAVE the response — you cannot retrieve it again
```

### 2. Get a Bearer token
```
# edit getToken.js with clientID/clientSecret from step 1
node getToken.js
```

### 3. Build the logging middleware
```
cd logging_middleware
npm install
npm run build
```

### 4. Stage 1 — Priority Inbox (top 10)
```
cd notification_app_be
npm install
BEARER_TOKEN=<paste_token> npm run stage1
# capture screenshot of output -> screenshots/stage1_output.png
```

### 5. Stage 2 — React frontend (must run on http://localhost:3000)
```
cd notification_app_fe
cp .env.example .env       # then paste your token in .env
npm install
npm start                  # opens http://localhost:3000
```

## Notes
- All `console.log` is replaced by the `Log()` middleware from `logging-middleware`.
- Frontend uses **Material UI only** (no ShadCN, no other CSS libs).
- No login/registration UI — users are assumed pre-authorized per the spec.
- Read state is tracked in-session via React Context.
