---
title: Document AI com OCR no CEIA
date: 2023-03-01
summary: Dois projetos de machine learning e visão computacional no Centro de Excelência em IA da UFG que extraíam informação estruturada de documentos digitalizados, com pré-processamento em OpenCV e OCR com Tesseract em Python.
---

De 2020 a 2023 fui pesquisador e engenheiro no CEIA, o Centro de Excelência em Inteligência Artificial da UFG, primeiro com uma bolsa de pesquisa da FAPEG enquanto terminava o mestrado e depois em tempo integral. Trabalhei em dois projetos com o mesmo problema no centro, o que hoje o mercado chama de intelligent document processing: muita informação importante vive em documentos impressos, assinados, carimbados e digitalizados, e alguém precisa digitá-la de volta num sistema, à mão.

## O pipeline

Os dois projetos transformavam imagens de documentos em dados estruturados em três etapas.

1. Pré-processamento de imagem com OpenCV: endireitar páginas tortas, remover ruído, corrigir contraste, binarizar e segmentar a página nas regiões que importam, para o OCR receber um pedaço limpo de cada vez.
2. OCR com o Tesseract, o motor de código aberto criado pela HP e depois mantido pelo Google, usado pelas suas bibliotecas em Python e ajustado para cada tipo de região.
3. Extração de informação: machine learning e regras para encontrar campos como nomes, datas e números de documentos no texto reconhecido, validá-los e devolvê-los como registros estruturados.

O Tesseract lê muito bem um texto limpo, e digitalizações reais nunca são limpas: sombra, baixa resolução, carimbos em cima do texto e tabelas cheias de linhas. A maior parte da precisão veio da visão computacional antes do OCR e da validação depois dele, e não do OCR em si.

Foi a primeira vez que tirei machine learning da pesquisa e o coloquei em algo de que as pessoas iam depender todos os dias, e isso explica boa parte do cuidado que tenho em validar o que um modelo devolve em vez de confiar nele.

Stack: Python, OpenCV, Tesseract OCR, visão computacional, processamento de imagens, machine learning, extração de informação, document AI, intelligent document processing.
