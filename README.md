# Browserless × LangChain

Runnable Python and JS examples for the [Browserless](https://www.browserless.io/?utm_source=github&utm_medium=referral&utm_campaign=browserless-langchain&utm_content=intro) MCP server. Browserless is a **stateful** MCP server: a multi-turn browser agent works in a real ReAct loop over HTTP, not just batched single-call mode.

Part of **[Browserless](https://www.browserless.io/?utm_source=github&utm_medium=referral&utm_campaign=browserless-langchain&utm_content=top-banner)**: real browsers for AI agents and automation, in our cloud or yours.

[Get a free API key](https://www.browserless.io/signup/email?plan=free&utm_source=github&utm_medium=referral&utm_campaign=browserless-langchain&utm_content=cta-api-key) · [Docs](https://docs.browserless.io/ai-integrations/langchain?utm_source=github&utm_medium=referral&utm_campaign=browserless-langchain&utm_content=cta-docs) · [Quickstart](#python)

The hosted endpoint at `https://mcp.browserless.io/mcp` exposes its tools, auto-importable via `langchain-mcp-adapters` — no partner package needed.

| | Stateless tools | Stateful tools |
|---|---|---|
| | `smartscraper`, `search`, `map`, `crawl`, `export`, `performance`, `function` | `agent`, `skill` |
| Use case | Single-shot scraping, research, data extraction | Multi-turn browser automation, ReAct loops with persistent browser state |

> **Multi-turn agent**: Each `browserless_agent` call is one-shot by default. Set `keepSessionAlive: true` on the first call, pass the returned `sessionId` on every later call, and close the browser when finished. See [`python/README.md`](./python/README.md#note-on-python-session-handling).

## Python

```python
import os
from langchain_mcp_adapters.client import MultiServerMCPClient

client = MultiServerMCPClient({
    "browserless": {
        "transport": "http",
        "url": "https://mcp.browserless.io/mcp",
        "headers": {"Authorization": f"Bearer {os.environ['BROWSERLESS_TOKEN']}"},
    }
})
tools = await client.get_tools()
print([t.name for t in tools])
```

See [`python/`](./python/) for full notebooks: `quickstart.ipynb`, `research_agent.ipynb`, `browser_agent.ipynb`.

## JS / TypeScript

```ts
import { MultiServerMCPClient } from "@langchain/mcp-adapters";

const client = new MultiServerMCPClient({
  mcpServers: {
    browserless: {
      transport: "http",
      url: "https://mcp.browserless.io/mcp",
      headers: { Authorization: `Bearer ${process.env.BROWSERLESS_TOKEN}` },
    },
  },
});
const tools = await client.getTools();
console.log(tools.map((t) => t.name));
```

See [`js/`](./js/) for full scripts: `quickstart.ts`, `research_agent.ts`, `browser_agent.ts`.

## Get a token

[Sign up for free](https://www.browserless.io/signup/email?plan=free&utm_source=github&utm_medium=referral&utm_campaign=browserless-langchain&utm_content=token)

## Links

- Browserless MCP server setup: [docs.browserless.io/mcp/browserless-mcp-server/setup](https://docs.browserless.io/mcp/browserless-mcp-server/setup?utm_source=github&utm_medium=referral&utm_campaign=browserless-langchain&utm_content=docs)
- Python adapter: [`langchain-mcp-adapters`](https://github.com/langchain-ai/langchain-mcp-adapters)
- JS adapter: [`@langchain/mcp-adapters`](https://github.com/langchain-ai/langchainjs/tree/main/libs/langchain-mcp-adapters)

## More from Browserless

- [`browserless`](https://github.com/browserless/browserless): headless browsers for Puppeteer and Playwright, in Docker or our cloud.
- [`browserless-mcp`](https://github.com/browserless/browserless-mcp): give any AI agent a real browser through the Model Context Protocol.
- [`browserless-cli`](https://github.com/browserless/browserless-cli): turn logins from your local browser into reusable cloud profiles, from your terminal.
- [`bap-py`](https://github.com/browserless/bap-py): Python client for the Browser Automation Protocol (BAP).
- Other plugins: [Claude Code](https://github.com/browserless/claude-plugin), [Cursor](https://github.com/browserless/cursor-mcp-plugin), [Gemini CLI](https://github.com/browserless/gemini-extension), [n8n](https://github.com/browserless/n8n-nodes-browserless-api), [Dify](https://github.com/browserless/dify-plugin).
- Other framework examples: [LlamaIndex](https://github.com/browserless/browserless-llamaindex), [Agno](https://github.com/browserless/browserless-agno), [Mastra](https://github.com/browserless/mastra-cookbook).
- [All repositories](https://github.com/browserless)

[YouTube](https://www.youtube.com/@browserless) · [Blog](https://www.browserless.io/blog?utm_source=github&utm_medium=referral&utm_campaign=browserless-langchain&utm_content=footer) · [Changelog](https://www.browserless.io/changelog?utm_source=github&utm_medium=referral&utm_campaign=browserless-langchain&utm_content=footer) · [Status](https://status.browserless.io/) · [X](https://x.com/browserless) · [LinkedIn](https://www.linkedin.com/company/browserless)
