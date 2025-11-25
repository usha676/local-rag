import fetch from "node-fetch";
import { Client } from "pg";
import { config } from "./config.js";   
async function embed(text: string): Promise<number[]> {
  const res = await fetch(`${config.OLLAMA_URL}/api/embed`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: config.EMBEDDING_MODEL,
      input: text,
    }),
  });

  const data: any = await res.json();

  return (
    data.embedding ||
    data.embeddings?.[0] ||
    data.data?.[0]?.embedding ||
    data.data?.embedding
  );
}

async function searchSimilar(embedding: number[]) {
  const client = new Client({
    connectionString: config.DATABASE_URL,
  });

  await client.connect();

  const query = await client.query(
    `SELECT content, 1 - (embedding <=> $1) AS similarity
     FROM documents
     ORDER BY similarity DESC
     LIMIT 5`,
    [JSON.stringify(embedding)]
  );

  await client.end();
  return query.rows;
}

export async function answer(question: string) {
  const qEmbed = await embed(question);

  const results = await searchSimilar(qEmbed);

  const combinedContext = results
    .map((r) => r.content)
    .join("\n\n---\n\n");

  const prompt = `Use this context to answer the question.
If the context does not contain the answer, say "I don't know".

Context:
${combinedContext}

Question: ${question}
`;

  const response = await fetch(`${config.OLLAMA_URL}/api/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: config.CHAT_MODEL,
      prompt,
      stream: false,
    }),
  });

  const data: any = await response.json();

  return data.response || data.output || data;
}
