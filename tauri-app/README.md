# Tauri Next.js Signature Generator App

A desktop application built with Tauri (Rust backend) and Next.js (React frontend) that generates HMAC-SHA256 signatures for API authentication.

## Features

- Modern UI built with Next.js 14 and Tailwind CSS
- Rust backend for secure cryptographic operations
- Generates HMAC-SHA256 signatures with proper timestamp formatting
- UTC+7 timezone support (Bangkok/Hanoi timezone)

## Project Structure

```
tauri-app/
├── src/                    # Next.js frontend source
│   └── app/
│       ├── page.tsx        # Main React component
│       ├── globals.css     # Global styles with Tailwind
│       └── layout.html     # HTML template
├── src-tauri/              # Tauri/Rust backend
│   ├── src/
│   │   ├── main.rs         # Tauri application entry point
│   │   └── lib.rs          # Signature generation logic
│   ├── Cargo.toml          # Rust dependencies
│   ├── tauri.conf.json     # Tauri configuration
│   └── icons/              # Application icons
├── package.json            # Node.js dependencies
├── next.config.js          # Next.js configuration
├── tailwind.config.js      # Tailwind CSS configuration
└── tsconfig.json           # TypeScript configuration
```

## Prerequisites

- Node.js 18+ 
- Rust 1.70+
- Tauri CLI (`cargo install tauri-cli`)

## Installation

1. Install Node.js dependencies:
```bash
npm install
```

2. Ensure Rust and Tauri are installed:
```bash
# Install Rust if not already installed
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# Install Tauri CLI
cargo install tauri-cli
```

## Development

Run the development server with hot reload:

```bash
# Terminal 1: Start Next.js dev server
npm run dev

# Terminal 2: Start Tauri dev (in a new terminal)
npm run tauri:dev
```

Or simply run:
```bash
npm run tauri:dev
```

This will automatically start both the Next.js dev server and the Tauri application.

## Building for Production

```bash
npm run tauri:build
```

This will create platform-specific binaries in `src-tauri/target/release/bundle/`.

## How It Works

1. User enters their Auth/API Key and PostData (JSON) in the frontend
2. The frontend calls the Rust backend via Tauri's `invoke` API
3. The Rust backend:
   - Parses and cleans the JSON PostData
   - Generates a timestamp in UTC+7 timezone
   - Creates the sign string: `{cleanPostData}|{xtimestamp}`
   - Generates HMAC-SHA256 signature using the auth key
4. Results are displayed in the UI

## API Reference

### Tauri Command: `generate_signature`

**Parameters:**
- `authKey` (string): The authentication/API key
- `postData` (string): JSON string of the post data

**Returns:**
```typescript
{
  cleanPostData: string;    // Normalized JSON string
  xtimestamp: string;       // Timestamp in [YYYY-MM-DD]THH:mm:ss[+07:00] format
  xsign: string;            // The sign string (cleanPostData|xtimestamp)
  signature: string;        // Base64-encoded HMAC-SHA256 signature
}
```

## License

MIT
