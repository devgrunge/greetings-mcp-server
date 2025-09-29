import { McpServer, ResourceTemplate } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

const server = new McpServer({
  name: 'example-mcp-server',
  version: '1.0.0'
});



// Tool: get_data
server.registerTool(
  'get_data',
  {
    title: 'Get Data',
    description: 'Executa uma operação simples (soma, subtração, multiplicação, divisão, resto) entre dois inteiros',
    inputSchema: {
      a: z.number().int(),
      b: z.number().int(),
      operation: z.enum(['sum', 'subtract', 'multiply', 'divide', 'mod'])
    }
  },
  async ({ a, b, operation }: { a: number; b: number; operation: 'sum' | 'subtract' | 'multiply' | 'divide' | 'mod' }) => {
    console.log('[MCP] Tool get_data chamada com:', { a, b, operation });
    let result: number;
    switch (operation) {
      case 'sum': result = a + b; break;
      case 'subtract': result = a - b; break;
      case 'multiply': result = a * b; break;
      case 'divide': result = b !== 0 ? Math.trunc(a / b) : NaN; break;
      case 'mod': result = b !== 0 ? a % b : NaN; break;
      default: result = NaN;
    }
    return { content: [{ type: 'text', text: isNaN(result) ? 'Operação inválida' : String(result) }] };
  }
);

// Tool: list_data
server.registerTool(
  'list_data',
  {
    title: 'List Data',
    description: 'Executa uma operação entre uma lista de inteiros (sum, multiply, min, max)',
    inputSchema: {
      numbers: z.array(z.number().int()),
      operation: z.enum(['sum', 'multiply', 'min', 'max'])
    }
  },
  async ({ numbers, operation }: { numbers: number[]; operation: 'sum' | 'multiply' | 'min' | 'max' }) => {
    console.log('[MCP] Tool list_data chamada com:', { numbers, operation });
    if (!numbers.length) return { content: [{ type: 'text', text: 'Lista vazia' }] };
    let result: number;
    switch (operation) {
      case 'sum': result = numbers.reduce((a, b) => a + b, 0); break;
      case 'multiply': result = numbers.reduce((a, b) => a * b, 1); break;
      case 'min': result = Math.min(...numbers); break;
      case 'max': result = Math.max(...numbers); break;
      default: result = NaN;
    }
    return { content: [{ type: 'text', text: isNaN(result) ? 'Operação inválida' : String(result) }] };
  }
);





server.registerResource(
  'welcome',
  'res://welcome',
  {
    title: 'Mensagem de boas-vindas',
    description: 'Mensagem de boas-vindas',
    mimeType: 'text/plain'
  },
  async () => {
    console.log('[MCP] Resource welcome chamado');
    return {
      contents: [{ uri: 'res://welcome', text: 'Bem-vindo ao MCP Server!' }]
    };
  }
);


const transport = new StdioServerTransport();
server.connect(transport);