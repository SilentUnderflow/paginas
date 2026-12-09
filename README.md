# Páginas — Demonstrações Root Hardware

5 landing pages de demonstração (front-end apenas, HTML/CSS/JS estático) para a Root Hardware usar como portfólio de prospecção. Cada pasta é um site independente e autocontido, pronto para abrir direto no navegador ou publicar em qualquer hospedagem estática.

| Pasta | Negócio | Estilo |
|---|---|---|
| `barbearia-corte-certo/` | Barbearia Corte Certo | Escuro, masculino, preto/âmbar |
| `studio-bella-vista/` | Salão de beleza / Estética | Claro, rosa/dourado |
| `burguer-da-praca/` | Hamburgueria | Vibrante, amarelo/vermelho |
| `doce-tentacao/` | Doceria / Confeitaria | Doce, rosa/marrom |
| `oficina-ponto-certo/` | Oficina mecânica | Técnico, azul/laranja, com cena 3D (three.js) de carros na hero |

## Stack
- HTML/CSS/JS puro, sem build step, sem dependências de back-end
- Animações com **GSAP + ScrollTrigger** (CDN) em todos os sites
- **three.js** (CDN) na Oficina Ponto Certo
- Imagens via Unsplash (hotlink direto)
- Responsivo mobile-first (tráfego majoritariamente de Instagram)
- CTA de WhatsApp em todos os botões — link genérico `https://wa.me/5500000000000`, trocar pelo número real do cliente antes de enviar
- Rodapé discreto "Site criado por Root Hardware" em todas as páginas

## Como usar
Basta abrir o `index.html` de cada pasta no navegador, ou subir a pasta inteira em qualquer hospedagem estática (Netlify, Vercel, GitHub Pages, Cloudflare Pages).

Antes de enviar para um cliente: trocar o número do WhatsApp nos links `wa.me` e ajustar nome/endereço/horários se necessário.
