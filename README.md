# V. Ferreira Consultoria Gastronômica

Site da consultoria (página única, português e inglês). É gerado como arquivos estáticos, então pode ser hospedado em qualquer serviço de site estático.

## Publicar

Comando de build: `pnpm build` (ou `npm run build`)
Pasta publicada: `dist/client`
Versão do Node: 22 ou mais nova

- **Cloudflare Pages** (recomendado, gratuito e sem limite de tráfego): Workers & Pages → Criar → Pages → Conectar ao Git → escolher este repositório → predefinição de framework "Nenhuma", comando `pnpm build`, pasta `dist/client`. Cada alteração no GitHub publica sozinha.
- **Netlify**: o `netlify.toml` já tem o comando e a pasta.
- **Hospedagem comum (FTP)**: rode `pnpm build` e envie o conteúdo de `dist/client` para a pasta pública do servidor.

Opcional: defina a variável `SITE_URL` (por exemplo `https://www.seudominio.com.br`) na hospedagem para a imagem de compartilhamento usar o endereço completo.

## Fotos

As originais ficam em `fotos/` (não vão para o site publicado). Depois de trocar ou adicionar uma foto, rode `python3 scripts/fotos.py` para gerar as versões otimizadas em `public/img/web`.

## Rodar no computador

```bash
pnpm install
pnpm dev
```
