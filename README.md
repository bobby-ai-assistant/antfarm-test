# Antfarm Test

A simple Node.js project for testing antfarm workflows.

## Functions

### `greet(name)`

Returns a greeting string: `"Hello, <name>!"`

### `farewell(name)`

Returns a farewell string: `"Goodbye, <name>!"`

## Usage

```js
import { greet, farewell } from './index.js';

greet('World');    // "Hello, World!"
farewell('World'); // "Goodbye, World!"
```

## Testing

```bash
npm test
```
