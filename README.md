<div align="center">

# ✿ (FLOR)

**Uma flor de vidro desenhada só com código.**

72 pétalas translúcidas que desabrocham, respiram e seguem o mouse, em HTML, CSS e JavaScript puros.

[**Ver o site ↗**](https://vinical-bit.github.io/flor/) · [Código](https://github.com/Vinical-bit/flor)

![HTML](https://img.shields.io/badge/HTML-0b0f14?style=flat-square&logo=html5&logoColor=e9bb62)
![CSS](https://img.shields.io/badge/CSS-0b0f14?style=flat-square&logo=css3&logoColor=e9bb62)
![JavaScript](https://img.shields.io/badge/JavaScript-0b0f14?style=flat-square&logo=javascript&logoColor=e9bb62)
![Canvas 2D](https://img.shields.io/badge/Canvas_2D-0b0f14?style=flat-square&logoColor=e9bb62)
![Zero dependências](https://img.shields.io/badge/depend%C3%AAncias-0-e9bb62?style=flat-square)

</div>

---

## ( 01 ) — Sobre

Nenhuma imagem, nenhuma biblioteca. Cada pétala é **calculada em 3D** e desenhada no `<canvas>` a cada quadro: o código não mostra uma flor, ele a faz florescer.

O visual mistura uma flor translúcida, com pétalas brancas e centro dourado sobre fundo escuro, e um estilo editorial/tech: quadro arredondado, rótulos em fonte monoespaçada, título grande com uma palavra em itálico serifado e detalhes em dourado.

## ( 02 ) — Recursos

| | |
|---|---|
| ✿ **Flor procedural** | 72 pétalas em 6 anéis, geradas por código, com estrias, bordas onduladas e estames dourados. |
| ❋ **3D no canvas** | Cada pétala é posicionada em 3D, ordenada por profundidade e projetada em 2D. Gira e inclina com o mouse. |
| ✾ **Animação viva** | Desabrocha anel por anel, respira, solta pólen dourado que foge do cursor e floresce de novo ao clicar no selo giratório. |
| ❀ **Zero dependências** | Só HTML, CSS e JavaScript. Roda direto no navegador e publica no GitHub Pages sem build. |

Outros detalhes: tela de carregamento com contador, cursor personalizado, botão magnético, texto embaralhado no nome, faixa de palavras correndo, cards com inclinação 3D, texto que acende palavra por palavra ao rolar e terminal que digita sozinho.

## ( 03 ) — Como rodar

```bash
# clone o repositório
git clone https://github.com/Vinical-bit/flor.git
cd flor

# não precisa instalar nada: é só abrir
start index.html      # Windows
open index.html       # macOS
xdg-open index.html   # Linux
```

## ( 04 ) — Estrutura

```
flor/
├── index.html   # estrutura da página
├── style.css    # visual, layout e animações em CSS
└── script.js    # CONFIG com os textos + a flor em canvas + interações
```

## ( 05 ) — Personalizar

Todo o texto da página vem do objeto `CONFIG`, no começo do `script.js`:

```js
const CONFIG = {
  brand: "(FLOR)",
  url: "https://github.com/Vinical-bit/flor",
  description: "Uma flor de vidro desenhada só com código...",
  features: [ /* cards de recursos */ ],
  stack: ["HTML", "CSS", "JavaScript", "Canvas 2D", "GitHub Pages"],
  // ...
};
```

Para mudar a flor, edite o array `RINGS` no `script.js`: `n` é o número de pétalas do anel, `len` o comprimento, `w` a largura e `elev` o quanto o anel aponta para cima.

## ( 06 ) — Publicar no GitHub Pages

1. **Settings → Pages**
2. Em *Source*, escolha a branch `main` e a pasta `/ (root)`
3. Em um ou dois minutos o site fica em `https://vinical-bit.github.io/flor/`

---

<div align="center">

**Floresça.** ✿

© 2026 Vinical

</div>
