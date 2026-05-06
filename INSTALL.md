# Install TaskFlow Lab

TaskFlow Lab currently requires Node.js 20 or newer.

Docker is intentionally not required for the starter state. The course exercises will add Docker support progressively.

## macOS

Install Node.js with one of these options:

```sh
brew install node
```

Or download the current LTS installer from the official Node.js website.

Then run:

```sh
npm install
npm run dev
```

## Linux

Install Node.js 20 or newer using your distribution package manager or NodeSource.

Then run:

```sh
npm install
npm run dev
```

## Windows

Install Node.js 20 or newer from the official Node.js website.

Use PowerShell or Windows Terminal:

```powershell
npm install
npm run dev
```

## Verify

In another terminal:

```sh
npm test
npm run verify:local
```

If these pass, the starter app is ready for the course exercises.
