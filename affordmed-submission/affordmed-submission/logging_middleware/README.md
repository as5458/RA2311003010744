# Logging Middleware

Reusable logging package. Sends structured logs to the Test Server.

## Install (locally, from repo)
```
cd logging_middleware
npm install
npm run build
```

In your app:
```
npm install ../logging_middleware
```

## Usage
```ts
import { Log, setAuthToken } from "logging-middleware";

setAuthToken("YOUR_BEARER_TOKEN");

await Log("backend", "error", "handler", "received string, expected bool");
await Log("frontend", "info", "page", "rendered priority inbox");
```

## API
`Log(stack, level, package, message)` — returns `{ logID, message } | { error }`.

- **stack**: `"backend" | "frontend"`
- **level**: `"debug" | "info" | "warn" | "error" | "fatal"`
- **package**: backend/frontend/common — see source for full list
