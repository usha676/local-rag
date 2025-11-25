# 🔍 Local RAG (Retrieval-Augmented Generation) Using Node.js + PostgreSQL + pgvector + Ollama

This project implements a **Local RAG system** that retrieves relevant information from a custom knowledge base and generates meaningful answers using a **local LLM (Gemma 1B via Ollama)**.

It is fully offline, private, and cost-free — ideal for learning and real-world use cases.

---

## 🚀 Features

- Local LLM using **Ollama (Gemma 1B)**
- Vector embeddings using **nomic-embed-text**
- **pgvector** for similarity search
- Chunking and storage of knowledge into PostgreSQL
- Command-line RAG assistant (`npm run ask`)
- Clean TypeScript codebase

---

## 📁 Project Structure

local-rag/
│── src/
│ ├── ingest.ts # Reads knowledge.txt and stores embeddings
│ ├── cli_ask.ts # Ask your RAG a question
│ ├── config.ts # Loads environment variables
│ ├── utils.ts # Chunking logic
│── docker-compose.yml # PostgreSQL + pgvector setup
│── package.json
│── knowledge.txt # Your custom knowledge base
│── RAG_Full_Project_Report.pdf
│── RAG_Presentation.pptx
│── README.md


---

## 🛠️ Setup Instructions

### 1️⃣ Install dependencies  


npm install


### 2️⃣ Create the `.env` file  
Inside the **src** folder, create `.env`:



DATABASE_URL=postgres://rag:rag@localhost:5432/ragdb
OLLAMA_URL=http://localhost:11434

EMBEDDING_MODEL=nomic-embed-text
CHAT_MODEL=gemma3:1b


---

### 3️⃣ Start PostgreSQL + pgvector with Docker



docker compose up -d


---

### 4️⃣ Run ingestion (store your knowledge base)



npm run ingest


---

### 5️⃣ Ask questions using RAG



npm run ask


You will be prompted:



Enter your question:


---

## 🎯 Example Question



Explain the RAG project.


### Example Answer:

RAG improves model accuracy by retrieving relevant information from a vector database and combining it with LLM generation.

---

## 📊 Included Files

✔ Full PDF Project Report  
✔ PPT Presentation  
✔ Complete Source Code  
✔ README.md  

---

## 👩‍💻 Author
**Usha Rani**  
Local RAG Project — 2025

