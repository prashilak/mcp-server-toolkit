# MCP Server Toolkit

Reusable Node.js and TypeScript building blocks for creating reliable, secure and testable Model Context Protocol (MCP) servers.

> **Status:** Early development (`0.1.0`). APIs may change. This repository is a starter implementation, not a security certification or production-ready authentication framework.

## Goals

- Reduce repeated boilerplate when creating MCP servers.
- Encourage schema validation and predictable error handling.
- Keep diagnostics on `stderr` so stdio protocol output on `stdout` remains clean.
- Provide testable utilities and practical examples.
- Grow through documented issues and community contributions.

## Current starter features

- Minimal MCP server example using the official TypeScript SDK.
- Zod-based input parsing and validation helpers.
- Structured JSON logger.
- TypeScript strict mode and Vitest test setup.

## Requirements

- Node.js 20.19 or newer
- npm 10 or newer

## Getting started

```bash
git clone https://github.com/prashilak/mcp-server-toolkit.git
cd mcp-server-toolkit
npm install
npm test
npm run typecheck
npm run dev
```

The example server communicates over stdio. Configure it in an MCP-compatible client using the command `node` and the absolute path to `dist/index.js` after running `npm run build`, or use `npx tsx` with the absolute path to `src/index.ts` during development.

## Example tool

The starter server exposes a `greet` tool accepting a name and returning a greeting. It demonstrates the official MCP server API and Zod input schemas.

## Planned roadmap

- [x] Initial TypeScript project structure
- [x] Stdio MCP server example
- [x] Input validation helpers
- [x] Structured stderr logger
- [ ] Reusable tool-registration wrapper
- [ ] Authentication and authorization extension points
- [ ] Integration test harness
- [ ] HTTP transport example
- [ ] More production deployment examples

## Security

Do not commit API keys, passwords, tokens or private customer data. Validate all untrusted tool inputs. Apply least-privilege authorization in applications that expose sensitive operations. Report suspected vulnerabilities privately using the process in `SECURITY.md`.

## Contributing

Contributions are welcome. Please open an issue before making large changes, describe the problem and proposed solution, and include tests for behavior changes. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT. See [LICENSE](LICENSE).
