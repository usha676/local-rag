import dotenv from "dotenv";
dotenv.config();

export const config = {
  DATABASE_URL: process.env.DATABASE_URL!,
  OLLAMA_URL: process.env.OLLAMA_URL!,
  EMBEDDING_MODEL: process.env.EMBEDDING_MODEL!,
  CHAT_MODEL: process.env.CHAT_MODEL!,
};
