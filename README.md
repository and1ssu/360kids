# Performance 360° Kids — Landing Page

Landing page do **Método Performance 360° Kids** (nutrição esportiva para crianças atletas), feita em Next.js + Tailwind CSS e pronta para deploy na Vercel.

## Stack
- Next.js 14 (App Router) + React 18
- TypeScript
- Tailwind CSS 3
- Sem dependências de UI externas — componentes próprios e reutilizáveis

## Rodando localmente
```bash
npm install
npm run dev
```
Abra http://localhost:3000

## Build de produção
```bash
npm run build
npm run start
```

## Estrutura
```
app/                 # App Router (layout, página, estilos globais, favicon)
components/
  ui/                # Blocos reutilizáveis (Button, Card, Section, Reveal, ...)
  sections/          # Seções da landing (Hero, Benefits, FinalCTA, ...)
  StickyCTA.tsx      # Botão de compra flutuante (aparece ao rolar)
lib/
  content.ts         # TODO o conteúdo da página (textos, preços, depoimentos)
  colors.ts          # Paleta de destaques reutilizável
  cn.ts              # Helper para juntar classes
```

## Personalização rápida
- **Textos, preços e depoimentos:** edite `lib/content.ts`.
- **Link de checkout:** altere `site.checkoutUrl` em `lib/content.ts` (hoje aponta para a seção `#comprar`). Troque pelo link da Hotmart/Kiwify/Stripe.
- **Cores e tema:** ajuste a paleta em `tailwind.config.ts`.
- **Fontes:** trocadas no `<link>` do Google Fonts em `app/layout.tsx`.

## Deploy na Vercel
1. Suba o projeto para um repositório (GitHub/GitLab/Bitbucket).
2. Em vercel.com: **Add New → Project** e importe o repositório.
3. A Vercel detecta o Next.js automaticamente — clique em **Deploy**.

Ou via CLI:
```bash
npm i -g vercel
vercel
```
# 360kids
