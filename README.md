# Agência de Viagens

Versão mockup de um site de agência de viagens, baseada em um site que criei para uma cliente. Página única, feita com **HTML, CSS e JavaScript puro**, sem frameworks de interface.

Nesta versão de portfólio, nome, textos de apresentação e contatos foram adaptados ou trocados por exemplos.

> 🚧 Em construção: contatos ainda são exemplos e o site ainda não foi publicado.

## Seções

A página é montada pelo JavaScript, uma seção por arquivo:

| Seção | Arquivo | Conteúdo |
|---|---|---|
| Hero | `src/hero.js` | Marca em texto, com nome e tipo de serviço |
| Sobre mim | `src/sobre.js` | Foto, texto de apresentação e citação |
| Destinos | `src/destinos.js` | Carrossel com 11 destinos, cada um com foto e nome |
| Contato | `src/contato.js` | Botão de WhatsApp, e-mail e rodapé |

## Tecnologias

- **HTML** e **JavaScript (ES Modules)**: cada seção é uma função que devolve HTML.
- **CSS** próprio, em escala de cinza (as fotos são o único ponto de cor), com variáveis em `:root`, responsivo e com animação de entrada no scroll.
- **[Swiper](https://swiperjs.com/)** para o carrossel de destinos.
- **[Vite](https://vite.dev/)** para o servidor de desenvolvimento e o build.
- Fontes: Cormorant Garamond e Inter.

## Como o projeto funciona

O `index.html` tem só uma `<div id="app">` vazia. O `src/main.js` monta o site dentro dela e depois liga os comportamentos:

```
index.html  →  src/main.js
                 ├─ hero()      src/hero.js
                 ├─ sobre()     src/sobre.js
                 ├─ destinos()  src/destinos.js
                 ├─ contato()   src/contato.js
                 └─ iniciarComportamentos()  src/comportamentos.js
```

`src/comportamentos.js` roda **depois** de as seções serem desenhadas, porque precisa dos elementos já na página:

- o carrossel de destinos (Swiper), com setas no desktop e indicadores finos;
- a animação suave de entrada dos elementos com a classe `reveal`.

## Imagens

As fotos ficam em `public/` e são referenciadas pelo nome do arquivo, **com a extensão** (há `.jpg`, `.jpeg` e `.webp`):

| Arquivo | Uso |
|---|---|
| `destino-*.jpg / .jpeg / .webp` | Fotos dos 11 destinos do carrossel |
| `foto-fausto-ramos.jpeg` | Retrato na seção "Sobre mim" |
| `marca.png` | Marca em PNG, ainda não usada no site |

No JavaScript, o caminho é sempre montado com `import.meta.env.BASE_URL`, e não com `/` no começo. Assim as imagens continuam funcionando se o site for publicado numa subpasta (como no GitHub Pages):

```js
const base = import.meta.env.BASE_URL
// <img src="${base}destino-africa.jpg">
```

## Como editar

### Adicionar um destino

1. Coloque a foto em `public/` (nome sem acento e sem espaço, como `destino-japao.jpg`).
2. Em `src/destinos.js`, acrescente uma linha na lista `lista`:

```js
{ nome: 'Japão', arquivo: 'destino-japao.jpg', alt: 'Descrição da foto' },
```

O card e o slide do carrossel aparecem sozinhos.

### Trocar os contatos

No topo de `src/contato.js`:

```js
const whatsapp = 'https://wa.me/5500000000000'   // número no formato internacional
const email = 'seu.email@exemplo.com'
```

### Cores, fontes e medidas

Ficam nas variáveis `:root` no começo do `style.css`.

## Rodando localmente

Requer [Node.js](https://nodejs.org/).

```bash
npm install
npm run dev
```

O site abre em `http://localhost:5173`.

## Build

```bash
npm run build     # gera a pasta dist/
npm run preview   # serve a dist/ localmente para conferir o resultado final
```

Abrir o `dist/index.html` com duplo clique não funciona, porque os caminhos e os módulos exigem um servidor. A pasta `dist/` é gerada a cada build e não vai para o repositório.

## Próximos passos

- [ ] Trocar o e-mail e o WhatsApp de exemplo pelos contatos reais
- [ ] Decidir o uso da `marca.png` no hero (ou removê-la de `public/`)
- [ ] Comprimir as imagens maiores para o site carregar mais rápido
- [ ] Publicar o site (GitHub Pages, com `base` no `vite.config.js` e deploy por GitHub Actions)
