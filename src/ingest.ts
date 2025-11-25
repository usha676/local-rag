import fs from "fs";
import fetch from "node-fetch";
import { Client } from "pg";
import { chunkText } from "./utils.js";   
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
  return data.embedding || data.embeddings?.[0];
}

async function main() {
  const file = "knowledge.txt";

  if (!fs.existsSync(file)) {
    console.error(`❌ ERROR: '${file}' not found! Create it in project root.`);
    return;
  }

  const raw = fs.readFileSync(file, "utf8");
  const chunks = chunkText(raw);

  console.log(`Total chunks: ${chunks.length}`);

  const client = new Client({
    connectionString: config.DATABASE_URL,
  });

  await client.connect();

  for (const chunk of chunks) {
    const embedding = await embed(chunk);

    await client.query(
      "INSERT INTO documents (content, embedding) VALUES ($1, $2::vector)",
      [chunk, JSON.stringify(embedding)]
    );

    console.log("Inserted chunk");
  }

  await client.end();
}

main();
