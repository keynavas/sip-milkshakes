# SIP — Como editar e publicar

Landing page estática (HTML, CSS e JavaScript puros, sem dependências e sem etapa de build).

## Estrutura

```
index.html              página principal
favicon.svg             ícone da aba
vercel.json             configuração da Vercel (URLs limpas e cache das imagens)
assets/
  css/style.css         todo o visual
  js/data.js            sabores, textos e PREÇOS (edite aqui)
  js/sprites.js         posições dos elementos recortados (não precisa editar)
  js/main.js            carrossel, animações, cardápio e barra de seções
  img/                  fundos, elementos recortados e miniaturas de cada sabor
```

## Antes de publicar

- **Preços:** em `assets/js/data.js`, troque `price: 'R$ 00,00'` pelo valor de cada sabor.
- **Rodapé:** em `index.html`, substitua `[ENDEREÇO DA LOJA]`, `[BAIRRO]`, `[CIDADE]`, `[HORÁRIO]`, `[TELEFONE]` e `[E-MAIL]`.
- **Links:** troque os `href="#"` do WhatsApp, Instagram, TikTok, Privacidade e Termos pelos links reais (WhatsApp: `https://wa.me/55DDDNUMERO`).
- **Troca automática de sabor (opcional):** em `assets/js/main.js`, mude `AUTOPLAY_MS = 0` para `6000`.

## Testar no computador

Abra um terminal na pasta e rode um servidor simples:

```bash
npx serve .
# ou
python3 -m http.server 8000
```

Depois acesse http://localhost:8000 (abrir o `index.html` direto com duplo clique também funciona na maioria dos navegadores, mas o servidor é mais fiel ao site publicado).

## Subir no GitHub

```bash
git init
git add .
git commit -m "SIP — vitrine de milkshakes"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/sip-milkshakes.git
git push -u origin main
```

(Ou crie o repositório no github.com e arraste os arquivos da pasta pela opção "uploading an existing file".)

## Hospedar na Vercel

1. Entre em https://vercel.com e clique em **Add New → Project**.
2. Importe o repositório do GitHub.
3. Em **Framework Preset**, escolha **Other**. Deixe *Build Command* e *Output Directory* vazios.
4. Clique em **Deploy**. Cada novo `git push` publica a atualização automaticamente.
