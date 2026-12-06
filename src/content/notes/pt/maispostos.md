---
title: +Postos, meu trabalho de conclusão de curso
date: 2016-07-22
summary: Um app Android nativo em Java para achar o combustível mais barato por perto, feito com um colega sobre a Google Maps Android API e o Firebase Realtime Database, com preços alimentados pelos próprios usuários.
---

Em 2016, no meu trabalho de conclusão de curso na UFG, eu e um colega criamos o +Postos, um app Android nativo para uma pergunta bem brasileira: onde o combustível está mais barato agora? O preço muda de uma rua para a outra, e não havia um jeito simples de comparar antes de sair de casa.

O app abre num mapa da cidade com os postos ao redor. Ao tocar num posto, você vê os preços da gasolina, do etanol e do diesel, a bandeira, a nota dada por outros motoristas e a hora da última atualização. Segurando o dedo num ponto vazio do mapa, você cadastra um posto novo, e a barra de busca encontra um posto pelo nome.

## Como foi feito

É escrito em Java com o Android SDK e Gradle, com o código dividido em camadas de modelo, acesso a dados e controle. O mapa é um fragment da Google Maps Android API, com um marcador e uma janela de informações para cada posto e um listener de toque longo que abre o cadastro naquela latitude e longitude. A busca usa o SearchView do Android, e as telas seguem o Material Design com a support library.

Os dados vêm dos usuários, num modelo de crowdsourcing. Qualquer motorista pode atualizar um preço ou dar nota a um posto, e a mudança chega na hora a todos os outros, porque os postos ficam num Firebase Realtime Database, e não num servidor nosso. Para dois estudantes sem dinheiro para hospedagem, um backend serverless foi o que tornou possível um produto de verdade. O Firebase também cuidava do cadastro e da autenticação.

Olhando hoje, é código de quem estava aprendendo, mas foi a primeira vez que levei um produto da ideia até um celular, pensando num banco de dados real e em usuários reais. Só parte do projeto chegou ao GitHub, mas o essencial está lá: o mapa, as telas dos postos e a integração com o Firebase, em [github.com/marcosvsilva/MaisPostos](https://github.com/marcosvsilva/MaisPostos).

Stack: Java, Android, Android Studio, Gradle, Google Maps API, Firebase Realtime Database, Firebase Authentication, Google Play Services, Material Design, Git.
