// src/ws-server.ts

import { WebSocketServer } from 'ws';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';


const server = new McpServer({
  name: 'example-mcp-ws',
  version: '1.0.0'
});


server.registerTool(
  'ping',
  {
    title: 'Ping',
    description: 'Retorna pong: { value?: string }',
    inputSchema: { value: z.string().optional() }
  },
  async ({ value }: { value?: string }) => ({ content: [{ type: 'text', text: `pong${value ? `: ${value}` : ''}` }] })
);


const port = Number(process.env.PORT || 3333);
const wss = new WebSocketServer({ port });

wss.on('connection', (socket) => {
  // Para usar WebSocket, é necessário implementar um transporte customizado MCP.
  // Veja a documentação da SDK para detalhes de integração WebSocket.
  // Exemplo: criar um transporte MCP que use o socket para enviar/receber mensagens JSON-RPC.
  console.log('Nova conexão WebSocket recebida (transporte MCP customizado não implementado)');
});

console.log(`MCP WS server listening on ws://localhost:${port}`);