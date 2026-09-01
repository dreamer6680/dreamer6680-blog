import { createOllama } from 'ollama-ai-provider-v2';

import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  stepCountIs,
  streamText,
  tool,
  toUIMessageStream,
} from "ai";

import { z } from "zod";

import { source } from "@/lib/source";

import { Document, type DocumentData } from "flexsearch";

import type { ChatUIMessage, SearchTool } from "../../../components/ai/search";

interface CustomDocument extends DocumentData {
  url: string;
  title: string;
  description: string;
  content: string;
}

/**
 * Ollama OpenAI compatible API
 */
const ollama = createOllama({
  baseURL:'http://localhost:11434/api'
});
/**
 * 创建文档搜索索引
 */
const searchServer = createSearchServer();

async function createSearchServer() {
  const search = new Document<CustomDocument>({
    document: {
      id: "url",

      index: ["title", "description", "content"],

      store: true,
    },
  });

  const docs = await chunkedAll(
    source.getPages().map(async (page) => {
      if (!("getText" in page.data)) {
        return null;
      }

      return {
        title: page.data.title,

        description: page.data.description ?? "",

        url: page.url,

        content: await page.data.getText("processed"),
      } satisfies CustomDocument;
    }),
  );

  for (const doc of docs) {
    if (doc) {
      search.add(doc);
    }
  }

  return search;
}

/**
 * 防止一次加载过多 MDX
 */
async function chunkedAll<O>(promises: Promise<O>[]): Promise<O[]> {
  const SIZE = 50;

  const out: O[] = [];

  for (let i = 0; i < promises.length; i += SIZE) {
    out.push(...(await Promise.all(promises.slice(i, i + SIZE))));
  }

  return out;
}

/**
 * AI 指令
 */
const systemPrompt = [
  "You are an AI assistant for a documentation site.",

  "Always use the search tool when answering questions about this documentation.",

  "The search tool returns documentation JSON.",

  "Use returned documents as the source of truth.",

  "If the answer cannot be found, say you do not know.",

  "Answer in the same language as the user.",
].join("\n");

export async function POST(req: Request) {
  const reqJson = await req.json();

  const result = streamText({
    /**
     * Ollama model
     */
    model: ollama(process.env.OLLAMA_MODEL ?? "qwen2.5:7b"),

    /**
     * AI SDK v5
     * system prompt 放这里
     */
    instructions: systemPrompt,

    /**
     * Agent 最大工具调用次数
     */
    stopWhen: stepCountIs(5),

    /**
     * RAG search tool
     */
    tools: {
      search: searchTool,
    },

    messages: await convertToModelMessages<ChatUIMessage>(
      reqJson.messages ?? [],

      {
        convertDataPart(part) {
          if (part.type === "data-client") {
            return {
              type: "text",

              text: `[Client Context: ${JSON.stringify(part.data)}]`,
            };
          }
        },
      },
    ),

    toolChoice: "auto",
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({
      stream: result.stream,
    }),
  });
}

/**
 * Fumadocs 文档搜索工具
 */
const searchTool = tool({
  description: "Search the docs content and return raw JSON results.",

  inputSchema: z.object({
    query: z.string(),

    limit: z.number().int().min(1).max(100).default(10),
  }),

  async execute({ query, limit }) {
    const search = await searchServer;

    return await search.searchAsync(
      query,

      {
        limit,

        merge: true,

        enrich: true,
      },
    );
  },
}) satisfies SearchTool;
