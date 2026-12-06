---
title: PupRN, minha dissertação de mestrado
date: 2021-09-29
summary: Um pipeline de machine learning que faz a triagem de anormalidades oftalmológicas em recém-nascidos a partir de vídeos de pupilometria. Deep learning extrai a resposta da pupila à luz, feature engineering a transforma em dados, e uma árvore de decisão separa exames normais de alterados com cerca de 81% de acurácia.
---

A Organização Mundial da Saúde estima que o número de crianças com anormalidades oftalmológicas cresça cerca de 200 milhões entre 2000 e 2050. Muitas dessas condições têm tratamento quando descobertas cedo, e num recém-nascido cedo quer dizer dias. Minha dissertação de mestrado em Ciência da Computação na UFG perguntou se o reflexo pupilar à luz, o jeito como a pupila do bebê reage à luz, poderia apoiar essa triagem.

O exame é a pupilometria dinâmica. Uma câmera filma o olho enquanto luzes vermelha, verde, azul e branca piscam, e a pupila contrai e relaxa de forma involuntária, sem que o bebê precise colaborar. Os vídeos vieram da Fundação Banco de Olhos de Goiás, gravados com um pupilômetro portátil de baixo custo, com corpo impresso em 3D, câmera de 3 megapixels e um app de celular para controlá-lo.

## O pipeline

Chamei o método de PupRN, de pupila e RN, de recém-nascido. Ele segue o processo KDD, de descoberta de conhecimento em bases de dados:

1. Seleção dos dados: dos 97 vídeos de 40 recém-nascidos, fiquei com 75 vídeos de 34, com critérios explícitos de inclusão, como idade abaixo de 30 dias, olho visível em pelo menos 30% dos quadros e pelo menos 8 segundos entre os estímulos.
2. Processamento: um modelo de deep learning detecta a pupila e mede o raio em cada quadro. Esse modelo é o [DeepRN](/pt/work/pupil-tracking), que tem a sua própria nota.
3. Transformação: remoção de outliers, suavização por média móvel e normalização da série temporal do raio.
4. Feature engineering: para cada estímulo de luz, a cor dele e mais 14 variáveis descrevem o tamanho da pupila de 3 segundos antes até 15 segundos depois e a maior variação em cada intervalo.
5. Modelagem e avaliação: classificação binária com árvores de decisão, avaliada com validação cruzada de 10 partes.

O conjunto de dados era pequeno e desbalanceado. Os atermos eram 77% dele, e prematuridade, toxoplasmose e catarata dividiam o resto, poucos demais para separá-los. Juntei os três numa classe de alterados e usei oversampling para chegar a 60/40. Uma árvore de decisão J48, o C4.5 do Weka, classificou os exames em normais ou alterados com cerca de 81% de acurácia.

Também publiquei um benchmark de 4.400 quadros com as bordas da pupila anotadas à mão, para que outros pesquisadores possam avaliar rastreamento de pupila em exames reais de recém-nascidos. Todos os dados foram anonimizados e aprovados por um comitê de ética em pesquisa.

Defendi a dissertação em setembro de 2021, com orientação do Prof. Celso Camilo. O texto completo está [disponível aqui](https://files.cercomp.ufg.br/weby/up/1289/o/Dissertacao_Marcos-Vinicius-Ribeiro-Silva.pdf).

Stack: Python, TensorFlow, OpenCV, Weka, machine learning, deep learning, visão computacional, feature engineering, séries temporais, árvores de decisão, validação cruzada, dados desbalanceados, IA na saúde.
