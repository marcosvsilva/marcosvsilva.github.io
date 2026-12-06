---
title: BotWise
date: 2025-05-01
ongoing: true
summary: Um assistente de LLM em produção para um produto de gestão de força de trabalho. RAG sobre a documentação do produto, tool calling agêntico via MCP com confirmação humana, voz de entrada e saída, roteamento de modelos e guardrails, feito em Python e Node.js sobre o Gemini.
---

O BotWise é o assistente de IA que venho construindo na Softworks. Ele vive dentro de um produto de gestão de força de trabalho, o tipo de software que as empresas usam para escalas, folhas de ponto, férias e ausências, e as pessoas falam com ele do seu jeito, digitando ou por voz, em cinco idiomas. Por trás da janela de chat há um conjunto de serviços: um worker em Python que faz o trabalho de IA, serviços em Node.js que cuidam das conversas e integrações e um console web para configurar tudo.

## Retrieval-augmented generation

Perguntas do tipo “como eu faço…” são respondidas com RAG sobre o manual do produto. Os documentos são divididos com semantic chunking, para que um trecho termine onde o assunto muda, e não depois de um número fixo de tokens. Os trechos viram embeddings com o multilingual-e5-large e ficam no ChromaDB. Na hora da pergunta, uma busca vetorial traz os candidatos, um cross-encoder os reordena e o LLM escreve a resposta só a partir dos melhores trechos. Um cache semântico na frente disso tudo devolve uma resposta guardada quando a pergunta nova é parecida o bastante com uma já respondida, o que reduz latência e custo.

## Agentes e tool calling com MCP

Perguntas sobre os seus próprios dados e pedidos como “bate o meu ponto” ou “marca folga na sexta” passam pela API da empresa, exposta como ferramentas pelo Model Context Protocol (MCP), sempre com as permissões do próprio usuário. O assistente descobre as ferramentas em tempo de execução e comprime os schemas numa descrição que cabe num orçamento de tokens, em vez de colar as definições brutas no prompt.

As ações de escrita seguem um protocolo fixo que o modelo não consegue pular. O assistente propõe a mudança e espera uma confirmação explícita, entendida em cinco idiomas, digitada ou falada, e verificada contra caracteres parecidos e prompt injection. Depois ele lê o estado atual, faz a chamada uma vez, sem retry automático, lê o estado de novo e compara. Só essa comparação decide se ele diz ao usuário que a ação foi feita.

## Voz, roteamento e segurança

O speech-to-text roda no faster-whisper e o text-to-speech no Piper, os dois hospedados por nós. As respostas chegam em streaming, token a token. Um roteador de modelos manda cada pedido para o modelo Gemini no Vertex AI que combina com ele, com retries e fallbacks. Os prompts passam pelo Google Model Armor, e uma camada de guardrails confere a saída antes de ela chegar ao usuário.

## Engenharia

O worker é FastAPI com Pydantic, SQLAlchemy assíncrono e Alembic sobre PostgreSQL, com MongoDB e Redis ao lado. O lado Node.js é Express, Knex e Socket.io, com MinIO para arquivos, e tudo roda em Docker atrás de um nginx. Há logs estruturados, custo registrado por conversa até cada chamada de modelo e uma ferramenta de teste de carga minha que verifica mais do que throughput: se cada resposta seguiu o caminho certo e se os prompts perigosos foram barrados.

Stack: Python, FastAPI, LangChain, Gemini, Vertex AI, MCP, RAG, ChromaDB, sentence-transformers, PostgreSQL, MongoDB, Redis, Node.js, TypeScript, Express, Socket.io, Docker, nginx, pytest, Jest.
