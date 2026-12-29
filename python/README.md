# Browserless × LangChain (Python)

Runnable Python examples for the Browserless MCP server, using `langchain-mcp-adapters` + `langgraph`.

## Setup

```bash
python -m venv .venv && source .venv/bin/activate
pip install -e .
pip freeze > requirements.txt
export BROWSERLESS_TOKEN=<your-token>
export ANTHROPIC_API_KEY=<your-key>
```

Get a Browserless token at [account.browserless.io](https://account.browserless.io).

## Notebooks

| Notebook | What it shows | Tier |
|---|---|---|
| `quickstart.ipynb` | Connect, list tools, call `browserless_smartscraper` directly, run a stateless ReAct agent | 1 (stateless) |
| `research_agent.ipynb` | Multi-step search → scrape → summarize using stateless tools | 1 (stateless) |
| `browser_agent.ipynb` | Multi-turn browser agent: navigate → snapshot → click → re-snapshot → extract | 2 (stateful) |

### Note on Python session handling

Each `browserless_agent` call is one-shot by default. Set `keepSessionAlive: true` on the first call, pass the returned `sessionId` on every later call, and close the browser when finished.

`browser_agent.ipynb` shows this pattern. The notebook binds its tools to one MCP session with `client.session(...)`, but the browser itself is identified by `sessionId`, not by the MCP connection. The JS example in `../js/browser_agent.ts` uses the same pattern.

## Run

```bash
jupyter nbconvert --to notebook --execute quickstart.ipynb --output quickstart.executed.ipynb
jupyter nbconvert --to notebook --execute research_agent.ipynb --output research_agent.executed.ipynb
jupyter nbconvert --to notebook --execute browser_agent.ipynb --output browser_agent.executed.ipynb
```
