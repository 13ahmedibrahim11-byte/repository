# repository

curl -X POST -H "Authorization: Bearer $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github+json" \
  https://api.github.com/user/repos \
  -d '{"name":"my-repo","private":false}'

git init -b main
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/<your-username>/my-repo.git
git push -u origin main
mkdir router-guard && cd router-guard
git init -b main

# Create on GitHub and push (requires gh auth login)
gh repo create router-guard --public --source=. --remote=origin --push
router-guard/
├── .github/
│   └── workflows/
│       └── ci.yml
├── src/
│   ├── index.ts
│   └── guard.ts
├── test/
│   └── guard.test.ts
├── .gitignore
├── LICENSE
├── package.json
└── README.md
# router-guard

Route protection and navigation guard utilities for web applications.

## Quick Start

```bash
npm install router-guard
import { createGuard } from "./src/guard";

const guard = createGuard({
  isAuthenticated: () => Boolean(localStorage.getItem("token")),
  redirectTo: "/login",
});
**`.gitignore`**
```gitignore
node_modules/
dist/
coverage/
.env
.env.*
*.logexport interface GuardOptions {
  isAuthenticated: () => boolean | Promise<boolean>;
  redirectTo: string;
}

export interface GuardResult {
  allowed: boolean;
  redirectTo?: string;
}

export function createGuard(options: GuardOptions) {
  return async function canActivate(targetPath: string): Promise<GuardResult> {
    if (targetPath === options.redirectTo) {
      return { allowed: true };
    }

    const ok = await options.isAuthenticated();
    return ok ? { allowed: true } : { allowed: false, redirectTo: options.redirectTo };
  };
}
export * from "./guard";
name: CI

on:
  push:
    branches: [main]
  pull_request:

jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm test --if-present
