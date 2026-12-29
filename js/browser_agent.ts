/**
 * Tier 2: multi-turn browser agent.
 *
 * Each browserless_agent call is one-shot by default. Set keepSessionAlive
 * on the first call, pass the returned sessionId on later calls, and close
 * the browser when finished.
 */
import { MultiServerMCPClient } from "@langchain/mcp-adapters";
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { ChatAnthropic } from "@langchain/anthropic";

const MCP_URL =
  process.env.BROWSERLESS_MCP_URL ?? "https://mcp.browserless.io/mcp";

const client = new MultiServerMCPClient({
  mcpServers: {
    browserless: {
      transport: "http",
      url: MCP_URL,
      headers: { Authorization: `Bearer ${process.env.BROWSERLESS_TOKEN}` },
    },
  },
});

const tools = await client.getTools();
console.log(tools.map((t) => t.name));

// --- direct multi-turn proof: state must survive across calls ---
const agentTool = tools.find((t) => t.name === "browserless_agent")!;

const first = await agentTool.invoke({
  rationale: "Opening the example page",
  keepSessionAlive: true,
  method: "goto",
  params: { url: "https://example.com" },
});
const sessionId = JSON.stringify(first).match(/sessionId:\s*(s:[0-9A-Za-z-]+)/)?.[1];
if (!sessionId) {
  await client.close();
  throw new Error("No sessionId returned; was keepSessionAlive set?");
}

try {
  await agentTool.invoke({ rationale: "Reading the page snapshot", method: "snapshot", sessionId });
  const result = await agentTool.invoke({
    rationale: "Reading the page title",
    method: "evaluate",
    params: { content: "document.title" },
    sessionId,
  });
  console.log("page title:", result);
  if (!JSON.stringify(result).includes("Example Domain")) {
    throw new Error("Session state was not preserved between calls");
  }
} finally {
  await agentTool.invoke({ rationale: "Closing the browser", method: "close", sessionId });
}

// --- full ReAct loop with every Browserless tool ---
const agent = createReactAgent({
  llm: new ChatAnthropic({ model: "claude-sonnet-4-6" }),
  prompt:
    "Sessions are one-shot by default. Set keepSessionAlive to true on your first " +
    "browserless_agent call and pass the returned sessionId on every later call. " +
    "Close the browser with the close method when you are done.",
  tools,
});

const prompt =
  "Use browserless_agent to navigate to https://news.ycombinator.com, click the first story link, " +
  "and report the title and first paragraph of that page. Use snapshot/click/text methods step by step.";

const out = await agent.invoke({
  messages: [{ role: "user", content: prompt }],
});

console.log(out.messages.at(-1)?.content);

await client.close();
