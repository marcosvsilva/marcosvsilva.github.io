---
title: BotWise
date: 2025-05-01
ongoing: true
summary: A production LLM assistant for a workforce management product. RAG over the product documentation, agentic tool calling through MCP with human confirmation, voice in and out, model routing and guardrails, built in Python and Node.js on Gemini.
---

BotWise is the AI assistant I have been building at Softworks. It lives inside a workforce management product, the kind of software companies use for schedules, timesheets, holidays and absences, and people talk to it in their own words, typing or by voice, in five languages. Behind the chat window it is a set of services: a Python worker that does the AI work, Node.js services that handle conversations and integrations, and a web console to configure it.

## Retrieval-augmented generation

“How do I…” questions are answered with RAG over the product manual. Documents are split with semantic chunking, so a chunk ends where the topic changes instead of after a fixed number of tokens. Chunks are embedded with multilingual-e5-large and stored in ChromaDB. At question time a vector search brings back candidates, a cross-encoder reranks them, and the LLM writes the answer only from the best passages. A semantic cache in front of all this returns a stored answer when a new question is close enough to one already answered, which cuts both latency and cost.

## Agents and tool calling with MCP

Questions about your own data, and requests like “clock me in” or “book Friday off”, go through the company’s API exposed as tools over the Model Context Protocol (MCP), always with the user’s own permissions. The assistant discovers the tools at runtime and compresses their schemas into a description that fits a token budget, instead of pasting raw definitions into the prompt.

Write actions follow a fixed protocol that the model can’t skip. The assistant proposes the change and waits for an explicit confirmation, understood in five languages, typed or spoken, and checked against look-alike characters and prompt injection. Then it reads the current state, performs the call once with no automatic retries, reads the state again and compares. Only that comparison decides whether it tells the user the action was done.

## Voice, routing and safety

Speech-to-text runs on faster-whisper and text-to-speech on Piper, both self-hosted. Responses stream token by token. A model router sends each request to the Gemini model on Vertex AI that fits it, with retries and fallbacks. Prompts are screened with Google Model Armor, and a layer of guardrails checks the output before it reaches the user.

## Engineering

The worker is FastAPI with Pydantic, async SQLAlchemy and Alembic over PostgreSQL, with MongoDB and Redis alongside. The Node.js side is Express, Knex and Socket.io, with MinIO for files, and everything runs in Docker behind nginx. There is structured logging, cost tracking per conversation down to each model call, and a load-testing tool of my own that checks more than throughput: whether each answer took the right route and whether unsafe prompts were blocked.

Stack: Python, FastAPI, LangChain, Gemini, Vertex AI, MCP, RAG, ChromaDB, sentence-transformers, PostgreSQL, MongoDB, Redis, Node.js, TypeScript, Express, Socket.io, Docker, nginx, pytest, Jest.
