# Jackson Portifolio

Aplicativo mobile desenvolvido com React Native e Expo para apresentar perfil profissional, links de contato e habilidades tecnicas.

## Sobre o projeto

O app possui duas telas principais:

- Tela inicial com foto, nome e links de contato (LinkedIn, GitHub e Email)
- Tela de skills com cards de tecnologias e area de atuacao

A navegacao entre telas eh feita por controle de estado no componente principal.

## Tecnologias

- React Native
- Expo
- TypeScript
- React 19

## Requisitos

- Node.js 18+
- npm
- Expo Go (opcional, para testar no celular)

## Como executar

1. Instale as dependencias:

```bash
npm install
```

2. Inicie o servidor Expo:

```bash
npm run start
```

3. Rode no ambiente desejado:

```bash
npm run android
# ou
npm run ios
# ou
npm run web
```

## Scripts disponiveis

- npm run start: inicia o Expo
- npm run android: inicia diretamente no Android
- npm run ios: inicia diretamente no iOS
- npm run web: inicia a versao web

## Estrutura principal

- App.tsx
- src/screens/mainScreen/index.tsx
- src/screens/mainScreen/style.tsx
- src/screens/skillScreen/index.tsx
- src/screens/skillScreen/style.tsx

## Contato

- Nome: Jackson Barbosa
- LinkedIn: https://www.linkedin.com/in/jackson-barbosa-6a9b2b1b0/
- GitHub: https://github.com/jacksonbarbosa
- Email: jacksonboaviagem@outlook.com
