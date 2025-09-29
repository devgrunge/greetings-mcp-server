// src/server.ts

import { McpServer, ResourceTemplate } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';


const server = new McpServer({
  name: 'example-mcp-server',
  version: '1.0.0'
});


server.registerTool(
  'sum',
  {
    title: 'Soma',
    description: 'Soma números: { numbers: number[] }',
  inputSchema: { numbers: z.array(z.number()) }
  },
  async ({ numbers }: { numbers: number[] }) => ({ content: [{ type: 'text', text: String(numbers.reduce((a: number, b: number) => a + b, 0)) }] })
);

server.registerTool(
  'echo',
  {
    title: 'Ecoa',
    description: 'Ecoa o texto: { text: string }',
  inputSchema: { text: z.string() }
  },
  async ({ text }) => ({ content: [{ type: 'text', text }] })
);


server.registerResource(
  'welcome',
  'res://welcome',
  {
    title: 'Mensagem de boas-vindas',
    description: 'Mensagem de boas-vindas',
    mimeType: 'text/plain'
  },
  async () => ({
    contents: [{ uri: 'res://welcome', text: 'Bem-vindo ao MCP Server!' }]
  })
);


const transport = new StdioServerTransport();
server.connect(transport);