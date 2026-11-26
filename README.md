# Landing page · Renato Chagas Consultoria

React + TypeScript + Tailwind CSS + Lucide Icons (Vite), com painel de edição em `/admin` (Decap CMS).

## Rodar no computador
```bash
npm install
npm run dev            # site em http://localhost:5173
npx decap-server       # (em outro terminal) libera o painel local em http://localhost:5173/admin/index.html
npm run build          # gera a versão final em /dist
```

## Painel de edição (/admin)
O painel edita os arquivos de `src/content/` e envia fotos para `public/images/uploads/`.
Cada vez que alguém clica em **Publicar**, o painel salva a mudança no GitHub e a Netlify
atualiza o site sozinha em cerca de 1 minuto.

| Aba do painel | Arquivo | O que muda |
|---|---|---|
| SEO (Google e redes sociais) | `src/content/seo.json` | título, descrição, palavras-chave, imagem de compartilhamento, cidade, aparecer no Google |
| Informações gerais e contato | `src/content/geral.json` | WhatsApp, Instagram, formação, CREF, plano em destaque, avisos de exemplo |
| Textos da página | `src/content/textos.json` | título do topo, texto de apoio, botão, "Sobre", chamada final, formas de pagamento |
| Resultados (antes e depois) | `src/content/resultados.json` | adicionar/remover alunos, fotos de antes e depois |
| Depoimentos | `src/content/depoimentos.json` | relatos, nomes, fotos |
| Planos e valores | `src/content/planos.json` | preços, duração, benefícios |
| Perguntas frequentes | `src/content/faq.json` | perguntas e respostas |

As meta tags, o JSON-LD, o `robots.txt` e o `sitemap.xml` são gerados no build a partir da aba SEO (`seo-plugin.ts`).

## Área do admin dentro da página (antes e depois)
Abra `https://reanateam.netlify.app/#admin` (ou `seu-dominio/#admin`). Não existe nenhum botão
de admin no site: a área só abre por esse endereço.

Lá o Renato adiciona, edita, reordena, oculta e exclui resultados com fotos de antes e depois.
As fotos são reduzidas no navegador (máx. 1200 px, WebP) e salvas no Supabase; a mudança aparece
no site na hora, sem precisar publicar de novo.

**Status:** já configurado no projeto Supabase `lp-renateam` (tabela, fotos e regras de acesso criadas
com `supabase/setup.sql`). O endereço e a chave pública estão em `.env.production`, então a Netlify
não precisa de nenhuma variável extra: o site publicado já usa o banco.

Para conferir ou refazer:
1. Projeto em supabase.com: `https://uzuwceopqgtjanouyhxr.supabase.co`.
2. *SQL Editor*: rode `supabase/setup.sql` (desligue o tradutor do navegador antes).
3. *Authentication → Users*: o login do Renato (e-mail e senha). *Sign In / Providers*:
   *Allow new users to sign up* desligado.
4. Chave pública (*publishable* / *anon*) em `.env.production`. Nunca coloque a chave *secret* /
   *service_role* no código.

Rodando com `npm run dev`, o admin fica em modo demonstração. Para testar com o banco de verdade:
`npm run build && npm run preview` e abra `http://localhost:4173/#admin`.

Sem essas variáveis, a área de admin funciona em **modo demonstração** (salva só no navegador).
Enquanto o banco estiver vazio, o site mostra os resultados de `src/content/resultados.json`.

## Colocar no ar (uma vez só)
1. **GitHub:** crie um repositório (pode ser privado) e envie esta pasta para ele.
2. **Netlify:** *Add new project → Import an existing project → GitHub* e escolha o repositório.
   As configurações de build já estão em `netlify.toml`.
3. **Domínio:** em *Domain management* conecte o domínio. Depois, no painel, preencha
   *SEO → Endereço do site* e troque `SEU-DOMINIO` em `public/admin/config.yml`.
4. **Login do painel (GitHub OAuth):**
   - Em github.com/settings/developers crie um *OAuth App* com
     *Homepage URL* = endereço do site e *Authorization callback URL* = `https://api.netlify.com/auth/done`.
   - Na Netlify: *Project configuration → Access & security → OAuth → Install provider → GitHub* e cole o Client ID e o Secret.
   - O repositório (`lucck12/renato-chagas-lp`) já está em `public/admin/config.yml`.
5. **Acesso do Renato:** ele cria uma conta gratuita no GitHub e você o adiciona como colaborador do repositório.
   Para editar, ele abre `https://SEU-DOMINIO/admin` e clica em **Entrar com GitHub**.

## Antes de publicar
- [ ] Trocar os campos entre [colchetes] (aparecem destacados no site)
- [ ] Trocar resultados e depoimentos de exemplo pelos reais (com autorização) e desligar
      *Informações gerais → Mostrar avisos de "conteúdo de exemplo"*
- [ ] Revisar a política de privacidade (modal no rodapé, `src/components/Footer.tsx`)

## Estrutura
```
public/admin/            painel (Decap CMS): index.html + config.yml
public/images/uploads/   fotos enviadas pelo painel
public/images/og-image.jpg  imagem de compartilhamento
seo-plugin.ts            gera meta tags, robots.txt e sitemap.xml
src/content/*.json       conteúdo editável
src/config/site.ts       adapta o conteúdo para os componentes
src/components/          seções da página
```

## Hospedar na Hostinger (publicação automática)
O robô `.github/workflows/deploy-hostinger.yml` gera o site e envia para a Hostinger por FTP
a cada mudança no `main` (inclusive as feitas pelo painel `/admin`).
1. hPanel → *Arquivos → Contas FTP*: anote host, usuário e senha (pasta de envio: `public_html`).
2. GitHub → *Settings → Secrets and variables → Actions → New repository secret*:
   `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`.
3. GitHub → *Actions → Publicar na Hostinger → Run workflow* para o primeiro envio.
4. hPanel → *Segurança → SSL*: ative o SSL e "forçar HTTPS". O `public/.htaccess` cuida dos
   cabeçalhos de segurança e do cache.
5. Troque o endereço em *SEO → Endereço do site* (`src/content/seo.json`) e em `public/admin/config.yml`
   (`site_url`/`display_url`) pelo domínio novo.

O login do painel `/admin` continua usando o provedor OAuth do site na Netlify
(`site_domain: reanateam.netlify.app` em `config.yml`), então mantenha esse site da Netlify existindo.
