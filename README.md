# Leve Seu Lixo Daqui — Landing page

Next.js (App Router) + TypeScript. Sem dependências de UI além do Next/React.

## Rodar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Google Analytics (GA4)

Defina `NEXT_PUBLIC_GA_ID` com o ID de medição da propriedade GA4 (formato `G-...`) no `.env.local` e nas variáveis de ambiente do projeto na Vercel. O site envia o evento `social_media_click` com os parâmetros `platform` (`spotify` ou `instagram`) e `band_name`.

Para ver esses parâmetros nos relatórios, registre `platform` e `band_name` como dimensões personalizadas no GA4.

## Onde editar

- `lib/content.ts` — textos, datas, planos de apoio e **contatos** (troque o e-mail e o WhatsApp de exemplo).
- `app/globals.css` — cores (variáveis em `:root`) e a textura de papel reciclado (`body::before` / `body::after`).
- `components/ImagePlaceholder.tsx` — para trocar um placeholder por imagem real, coloque o arquivo em
  `public/images/` e passe `src="/images/arquivo.jpg"` e `alt="..."` no uso do componente em `app/page.tsx`.
