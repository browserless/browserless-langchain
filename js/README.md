# Browserless × LangChain (JS / TypeScript)

Runnable JS examples for the Browserless MCP server, using `@langchain/mcp-adapters` + `@langchain/langgraph`.

## Setup

Use Node.js **26.x** for development, selected by the root `.nvmrc`.
With nvm, run `nvm install && nvm use`
from the repository root, then enter `js/`. These reusable examples are also
validated on Node.js 22.x and 24.x for consumers using those supported LTS lines;
the development version does not impose a new runtime minimum.
The Python notebooks do not use Node.js.
On Linux, the official Node.js binary requires `libatomic.so.1`
(`libatomic1` on Debian/Ubuntu).

```bash
npm install
export BROWSERLESS_TOKEN=<your-token>
export ANTHROPIC_API_KEY=<your-key>
```

Get a Browserless token at [account.browserless.io](https://account.browserless.io).

## Scripts

| Script | What it shows | Tier |
|---|---|---|
| `quickstart.ts` | Connect, list tools, call `browserless_smartscraper` directly, run a stateless ReAct agent | 1 (stateless) |
| `research_agent.ts` | Multi-step search → scrape → summarize using stateless tools | 1 (stateless) |
| `browser_agent.ts` | Multi-turn browser agent: navigate → snapshot → click → re-snapshot → extract | 2 (stateful) |

**Tier 2**: Each `browserless_agent` call is one-shot by default. Set `keepSessionAlive: true` on the first call, pass the returned `sessionId` on every later call, and close the browser when finished.

## Run

```bash
npm run quickstart
npm run research
npm run browser   # tier 2
```
