# Site estilo Twitch (GitHub Pages)

Projeto simples de página para **um único streamer**, pronto para subir no **GitHub Pages**:
- player de vídeo ao vivo (HLS)
- chat em tempo real sem autenticação (usuário escolhe nick)

## Publicação no GitHub Pages
1. Suba estes arquivos para um repositório no GitHub.
2. Vá em **Settings → Pages**.
3. Em **Build and deployment**, escolha:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` (ou a branch desejada) e pasta `/ (root)`
4. Salve e aguarde o link do site.

## Desenvolvimento local (opcional)
Você pode abrir `index.html` direto no navegador, mas para melhor compatibilidade rode um servidor estático:

```bash
python3 -m http.server 3000
```

Depois abra `http://localhost:3000`.
