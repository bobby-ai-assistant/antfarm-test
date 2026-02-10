# Antfarm Test

A simple Node.js project for testing antfarm workflows.

## Functions

### `greet(name)`

Returns a greeting string.

- **Parameter:** `name` (string) — the name to greet
- **Returns:** `"Hello, <name>!"`

```js
import { greet } from './index.js';

greet('World'); // => "Hello, World!"
greet('Alice'); // => "Hello, Alice!"
```

### `farewell(name)`

Returns a farewell string.

- **Parameter:** `name` (string) — the name to bid farewell
- **Returns:** `"Goodbye, <name>!"`

```js
import { farewell } from './index.js';

farewell('World'); // => "Goodbye, World!"
farewell('Alice'); // => "Goodbye, Alice!"
```

## Quick Start

```js
import { greet, farewell } from './index.js';

console.log(greet('World'));    // "Hello, World!"
console.log(farewell('World')); // "Goodbye, World!"
```

## Testing

```bash
npm test
```
