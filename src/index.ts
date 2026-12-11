import { McpServer } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import * as z from "zod/v4";
import { createLogger } from "./logger.js";

const logger = createLogger("info");

const server = new McpServer({
  name: "mcp-server-toolkit-example",
  version: "0.1.0",
});

server.registerTool(
  "greet",
  {
    title: "Greet",
    description: "Return a friendly greeting for the supplied name.",
    inputSchema: {
      name: z.string().trim().min(1).max(80).describe("Name to greet"),
    },
  },
  async ({ name }) => ({
    content: [{ type: "text", text: `Hello, ${name}!` }],
  }),
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  logger.info("MCP server connected over stdio");
}

main().catch((error: unknown) => {
  logger.error("Failed to start MCP server", {
    message: error instanceof Error ? error.message : String(error),
  });
  process.exitCode = 1;
});
