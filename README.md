# Páginas — Demonstrações Root Hardware

11 landing pages de demonstração (front-end apenas, HTML/CSS/JS estático) para a Root Hardware usar como portfólio de prospecção. Cada pasta é um site independente e autocontido, pronto para abrir direto no navegador ou publicar em qualquer hospedagem estática.

### Leva 1 — brief original (arquivo único)

| Pasta | Negócio | Estilo |
|---|---|---|
| `barbearia-corte-certo/` | Barbearia Corte Certo | Escuro, masculino, preto/âmbar |
| `studio-bella-vista/` | Salão de beleza / Estética | Claro, rosa/dourado |
| `burguer-da-praca/` | Hamburgueria | Vibrante, amarelo/vermelho |
| `doce-tentacao/` | Doceria / Confeitaria | Doce, rosa/marrom |
| `oficina-ponto-certo/` | Oficina mecânica | Técnico, azul/laranja, com cena 3D (three.js) de carros na hero |

### Leva 2 — modelos sofisticados (arquivos separados HTML/CSS/JS, todos com three.js)

| Pasta | Negócio | Estilo | Cena 3D |
|---|---|---|---|
| `iron-pulse-studio/` | Academia / Box de treino | Escuro, vermelho/preto, agressivo | Campo de partículas de energia conectadas |
| `sorriso-prime/` | Clínica odontológica | Claro, verde-água/creme, elegante | Esfera orgânica distorcida (wireframe) |
| `pet-haus/` | Pet shop / Clínica veterinária | Claro, laranja/teal, divertido | Patinhas 3D flutuantes |
| `vista-urbana/` | Imobiliária | Escuro, dourado/marinho, sofisticado | Skyline wireframe de prédios |
| `marchetti-advocacia/` | Escritório de advocacia | Escuro, dourado/bordô, sóbrio | Colunas clássicas em wireframe giratório |

### Extra — demo sob medida

| Pasta | Negócio | Estilo | Cena 3D |
|---|---|---|---|
| `aurora-semijoias/` | Joalheria / Semijoias | Claro, dourado/creme, elegante e fluido | Campo de gemas 3D flutuantes (octaedros/icosaedros/tetraedros) com poeira dourada |

## Stack
- HTML/CSS/JS puro, sem build step, sem dependências de back-end
- Animações com **GSAP + ScrollTrigger** (CDN) em todos os sites
- **three.js** (CDN) na Oficina Ponto Certo (leva 1), nos 5 sites da leva 2 e na Aurora Semijoias
- Imagens via Unsplash (hotlink direto)
- Responsivo mobile-first (tráfego majoritariamente de Instagram)
- CTA de WhatsApp em todos os botões — link genérico `https://wa.me/5500000000000`, trocar pelo número real do cliente antes de enviar
- Rodapé discreto "Site criado por Root Hardware" em todas as páginas

## Como usar
Basta abrir o `index.html` de cada pasta no navegador, ou subir a pasta inteira em qualquer hospedagem estática (Netlify, Vercel, GitHub Pages, Cloudflare Pages).

Antes de enviar para um cliente: trocar o número do WhatsApp nos links `wa.me` e ajustar nome/endereço/horários se necessário.
