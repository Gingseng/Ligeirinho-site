# Ligeirinho Táxi e Guincho

Site institucional em React + Vite + Tailwind CSS.

## Desenvolvimento local

```bash
npm ci
npm run dev
```

## Verificação antes do deploy

```bash
npm run lint
npm run build
```

O build de produção é gerado em `dist`.

## Deploy na Vercel

O projeto já inclui `vercel.json`.

- Framework: `Vite`
- Install command: `npm ci`
- Build command: `npm run build`
- Output directory: `dist`

## Deploy no Render

O projeto já inclui `render.yaml` para Static Site.

- Build command: `npm ci && npm run build`
- Publish directory: `dist`
- Rewrite SPA: `/*` para `/index.html`

## Informações do PDF

- CNPJ: `134.047/0001-90`
- WhatsApp: `(67) 99301-8518`
- E-mail: `enockfilho43@gmail.com`
- Endereço: `Rua Marcos de Garcia Leal, Nº 415 - CEP: 79621-170`
