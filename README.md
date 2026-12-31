# router-guard

Small, framework-independent route protection utilities for JavaScript applications.

`router-guard` evaluates whether navigation to a target path is allowed and returns a redirect instruction when authentication is required.

## Installation

```bash
npm install router-guard
```

## Usage

```ts
import { createGuard } from "router-guard";

const guard = createGuard({
  isAuthenticated: () => Boolean(localStorage.getItem("token")),
  redirectTo: "/login",
});

const result = await guard("/dashboard");

if (!result.allowed) {
  window.location.assign(result.redirectTo!);
}
```

The `isAuthenticated` function may be synchronous or return a promise.

## API

### `createGuard(options)`

Creates an asynchronous route guard.

```ts
interface GuardOptions {
  isAuthenticated: () => boolean | Promise<boolean>;
  redirectTo: string;
}
```

- `isAuthenticated` determines whether the user may continue.
- `redirectTo` is returned when authentication fails.

### `GuardResult`

```ts
interface GuardResult {
  allowed: boolean;
  redirectTo?: string;
}
```

When navigation is allowed, `allowed` is `true` and `redirectTo` is omitted. When authentication fails, `allowed` is `false` and `redirectTo` contains the configured login path.

The configured login path is always allowed, preventing redirect loops.

## Framework integration

The guard is framework-independent and can be used with a router by adapting its result to the router's navigation API.

```ts
const result = await guard(targetPath);

if (!result.allowed) {
  navigate(result.redirectTo!);
}
```

## Development

```bash
npm install
npm test
npm run build
```

## Contributing

Issues and pull requests are welcome. Please include a focused test for behavior changes.

## License

MIT
