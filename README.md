# Maluvi Store

Site da Maluvi Store: blog + materiais escolares + ebooks de resumo.

## Estrutura de pastas

```
src/
  components/   -> peças reutilizáveis (Header, Footer, etc.)
  pages/        -> cada página do site (Home, Produto)
  data/         -> os produtos, ebooks e posts de exemplo
  App.jsx       -> organiza as rotas (qual página abre em cada link)
  main.jsx      -> ponto de entrada do React
  index.css     -> estilos globais e responsividade
```

## Como rodar localmente

```
npm install
npm run dev
```

## Como subir na Vercel (gratuito)

1. Crie uma conta em vercel.com (pode usar login do GitHub)
2. Suba esta pasta para um repositório no GitHub
3. Na Vercel, clique em "Add New Project" e importe o repositório
4. A Vercel detecta automaticamente que é um projeto Vite — não precisa configurar nada
5. Clique em Deploy

O site fica disponível em um endereço gratuito tipo `maluvi-store.vercel.app`.
