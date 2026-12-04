# Site institucional Horizontec

Site de uma página para apresentar a Horizontec e seu produto Solaris.

## Produto

[Solaris](https://solaris.horizontecnology.com) ajuda a criar currículos personalizados e buscar vagas de acordo com as necessidades de cada pessoa.

## Tecnologias

- Angular
- TypeScript
- HTML
- CSS

## Organização do projeto

Os arquivos da aplicação ficam na raiz do projeto, sem uma pasta `src/`:

```text
horizontec10/
├── public/
│   └── assets/
│       ├── logo.png
│       ├── solaris-logo.png
│       └── horizontec-icon.svg
├── app/
│   ├── app.component.ts
│   ├── app.component.html
│   ├── app.component.css
│   ├── features/
│   │   └── theme/
│   │       ├── theme.model.ts
│   │       ├── theme.service.ts
│   │       └── theme-toggle/
│   │           └── theme-toggle.component.{ts,html,css}
│   ├── pages/
│   │   └── home/
│   │       └── home-page.component.{ts,html,css}
│   └── components/
│       ├── layout/
│       │   ├── site-header/
│       │   │   └── site-header.component.{ts,html,css}
│       │   └── site-footer/
│       │       └── site-footer.component.{ts,html,css}
│       ├── ui/
│       │   ├── brand-logo/
│       │   │   └── brand-logo.component.{ts,html,css}
│       │   ├── button/
│       │   │   └── button.component.{ts,html,css}
│       │   └── section-title/
│       │       └── section-title.component.{ts,html,css}
│       └── sections/
│           ├── hero/
│           │   └── hero-section.component.{ts,html,css}
│           ├── company/
│           │   └── company-section.component.{ts,html,css}
│           └── solaris/
│               └── solaris-section.component.{ts,html,css}
├── styles/
│   └── global.css
├── index.html
├── main.ts
├── angular.json
├── package.json
├── tsconfig.json
└── tsconfig.app.json
```

### Responsabilidades

- `app/pages/`: páginas da aplicação. A página inicial organiza as seções e elementos compartilhados.
- `app/components/layout/`: elementos de estrutura, como cabeçalho e rodapé.
- `app/components/ui/`: elementos visuais reutilizáveis, como logo, botões e títulos de seção.
- `app/components/sections/`: conteúdo específico da página inicial, como apresentação da empresa e Solaris.
- `app/features/`: funcionalidades reutilizadas pelas páginas. `features/theme/` controla os temas claro e escuro.
- `styles/global.css`: variáveis de cor, temas e estilos globais compartilhados.
- `public/assets/`: imagens e outros arquivos estáticos.

Cada página e componente mantém seu próprio HTML, TypeScript e CSS. Use o CSS local para layout e detalhes específicos; use as variáveis de `styles/global.css` para cores e regras compartilhadas. O `angular.json` configura a aplicação para usar `main.ts`, `index.html` e `styles/global.css` a partir da raiz.

O tema acompanha a preferência do sistema por padrão. O controle no cabeçalho permite alternar entre claro e escuro e salva a escolha no navegador.

## Desenvolvimento

```bash
npm install
npm start
```

Para gerar a versão de produção:

```bash
npm run build
```
