# Example client

Example POS emulator client implementation of the websocket API.

## Running locally

You need [NodeJS 22+](https://nodejs.org/en/) and [pnpm](https://pnpm.io/).

```bash
pnpm install
pnpm dev
```

A web interface will start on http://localhost:3000/.

1. Enter the IP address of the iPad running the Blink app.
2. Click "Connect" to navigate to the POS emulator page.

### Production build

```bash
pnpm build
pnpm start
```

### Generating the message types

To generate typescript types for the messages from the AsyncAPI spec, run:

```bash
pnpm run generateTypes
```
