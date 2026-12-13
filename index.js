// Плагин DSH: подключает лежащий рядом MCP-сервер через штатный MCP-клиент.
import { fileURLToPath } from 'node:url'
import * as mcpClient from '@deepseek-ai/dsh-mcp-client'

export const name = 'dsh-mail-mcp'
export const inject = ['tools']

export async function apply(ctx) {
  await ctx.plugin(mcpClient, {
    serverName: 'mail',
    transport: 'stdio',
    command: process.execPath,
    args: [fileURLToPath(new URL('./server.js', import.meta.url))],
  })
}
