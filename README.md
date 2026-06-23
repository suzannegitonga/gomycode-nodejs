# Node Checkpoint Project

## Overview

This repository contains a small Node.js checkpoint project with example scripts that demonstrate basic Node features such as console output, file system operations, HTTP server creation, password generation, and email sending.

## Project Structure

- `hello-world.js` - Prints "HELLO WORLD" to the console.
- `file-system.js` - Demonstrates file creation and reading using the built-in `fs` module.
- `server.js` - Creates a simple HTTP server using the built-in `http` module and listens on port 3000.
- `password-generator.js` - Generates a secure password using the `generate-password` package.
- `email-sender.js` - Sends an email using `nodemailer` and Gmail SMTP configuration.
- `package.json` - Project metadata and dependency definitions.
- `package-lock.json` - Exact dependency tree used by npm.

## Prerequisites

- Node.js installed (version 16.x or later recommended)
- npm installed

## Installation

1. Open a terminal in the project directory.
2. Run:

```bash
npm install
```

This installs the project dependencies defined in `package.json`.

## Usage

### Run `hello-world.js`

```bash
node hello-world.js
```

Output:

```text
HELLO WORLD
```

### Run `file-system.js`

```bash
node file-system.js
```

This script:

- Writes `welcome.txt` with the content `Hello Node\n`
- Writes `hello.txt` with the content `Reading data from hello.txt!\n`
- Reads and prints the contents of `hello.txt`

### Run `server.js`

```bash
node server.js
```

Then open `http://localhost:3000/` in your browser to see a simple HTML response.

### Run `password-generator.js`

```bash
node password-generator.js
```

This script generates and prints a random password with:

- length: 12
- numbers included
- symbols included

### Run `email-sender.js`

```bash
node email-sender.js
```

> Important: You must update `email-sender.js` before running this script.

Replace the placeholder values in the `auth` section and in the `from`/`to` fields:

- `YOUR_EMAIL@gmail.com`
- `YOUR_APP_PASSWORD`

This script uses Gmail credentials and sends a test email to the specified recipient.

## Dependencies

- `generate-password` - Generates random passwords.
- `nodemailer` - Sends email via SMTP services like Gmail.

## Notes

- `package.json` uses CommonJS modules (`type: "commonjs"`).
- There is no automated test configuration in this project.
- The `email-sender.js` script should be configured with valid Gmail credentials before use.

## License

This project is provided as-is with no license specified in `package.json`.
