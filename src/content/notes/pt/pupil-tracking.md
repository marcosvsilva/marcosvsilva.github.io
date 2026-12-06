---
title: DeepRN
date: 2021-10-20
summary: Uma rede neural convolucional para detecção e rastreamento da pupila em vídeos de pupilometria de recém-nascidos. Com transfer learning e muito data augmentation, chegou a 84% de acurácia, contra 37% e 18% dos rastreadores clássicos do estado da arte.
---

Na minha [dissertação de mestrado](/pt/work/puprn) eu precisava de um número de cada quadro do vídeo: o raio da pupila do bebê. Rastreadores de pupila existem há anos e funcionam bem com adultos sentados diante de uma câmera fixa. Recém-nascidos não ficam parados. A câmera fica na mão, o bebê se mexe, o olho fecha e os estímulos de luz refletem na córnea.

Nos 4.400 quadros que anotei à mão, 1.000 tinham borrão de movimento, 201 tinham a pupila oculta, 200 tinham um reflexo na córnea com o mesmo formato redondo de uma pupila e 160 quase não tinham contraste entre pupila e íris. Dois algoritmos clássicos do estado da arte, ElSe e ExCuSe, acharam o centro a menos de 10 pixels em só 37% e 18% dos quadros.

## Três iterações

1. PPL, só visão computacional clássica: equalização de histograma, filtros gaussiano e de mediana, abertura morfológica, binarização e ajuste de elipse sobre os contornos. 38% de acurácia.
2. CenterPupil, um híbrido: a rede DeepEye, uma CNN residual com atrous spatial pyramid pooling (ASPP), propõe o centro, e uma busca de contornos a partir desse ponto encontra as bordas da pupila. 57%.
3. DeepRN, deep learning de ponta a ponta. 84%.

## A rede

O DeepRN é uma rede neural convolucional montada com blocos do Inception-v4, três blocos A e quatro blocos B com metade dos filtros, com ideias do YOLO e do Network in Network. Ela recebe um quadro de 192×192 em tons de cinza e resolve um problema de regressão: quatro saídas, os extremos de cima, de baixo, da esquerda e da direita da pupila, dos quais o centro e o raio saem direto. No fim, global average pooling no lugar das camadas densas, com dropout antes dele, batch normalization em todas as convoluções, inicialização Xavier e regularização L2. O treino usa a função de perda Huber, menos sensível aos outliers que rótulos ruidosos produzem, e o otimizador Adam com limite na norma do gradiente.

Usei transfer learning, partindo de pesos pré-treinados em grandes bases de adultos como LPW, ElSe, ExCuSe e Świrski, e fiz o fine-tuning com 70% dos meus quadros anotados, com divisão de 90/10 entre treino e validação, numa NVIDIA Titan Xp.

A maior parte do ganho veio dos dados, não da arquitetura. O pipeline de data augmentation reproduz as falhas reais dos exames: borrão, redução, recorte, espelhamento, mudança de exposição, oclusões sintéticas e reflexos sintéticos aleatórios, cada um com a sua probabilidade.

## Corrigindo o raio

Um bom raio em pixels ainda não é uma boa medida. Quando a mão que segura a câmera chega mais perto, a pupila parece maior mesmo sem ter mudado. Por isso o raio é normalizado em relação ao olho no mesmo quadro, uma referência que se move junto com a câmera. Depois a série temporal é limpa: outliers além de três desvios-padrão são trocados pela média dos 20 vizinhos, uma média móvel suaviza a curva entre os estímulos e o segundo de cada estímulo de luz é removido. O que sobra é o reflexo pupilar à luz, a curva da qual o classificador aprende.

Stack: Python, TensorFlow, OpenCV, NumPy, CNN, Inception, transfer learning, data augmentation, visão computacional, processamento de imagens, detecção de objetos, CUDA.
