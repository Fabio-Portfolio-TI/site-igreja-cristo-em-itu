# Como publicar o site (passo a passo)

Guia para colocar o site da Igreja de Cristo em Itu no ar, de graça, no Cloudflare Pages,
com o domínio `cristoemitu.com.br`.

Ordem recomendada: **GitHub → Cloudflare Pages (teste no endereço .pages.dev) → domínio**.
Assim você vê o site funcionando antes de mexer no Registro.br.

---

## O que você vai precisar

1. Uma conta gratuita no **GitHub** (github.com) — é onde o código do site fica guardado.
2. Uma conta gratuita no **Cloudflare** (cloudflare.com).
3. O acesso ao **Registro.br** (login do titular do domínio, CNPJ 58.974.601/0001-85) —
   só para a última etapa, a do domínio próprio.

Nada disso tem custo. Não é preciso cartão de crédito.

---

## Etapa 1 — Colocar o projeto no GitHub

Você já tem a pasta do projeto no seu computador. O jeito mais fácil para quem não mexe
com terminal é o aplicativo **GitHub Desktop** (desktop.github.com).

1. Instale o GitHub Desktop e entre com a sua conta do GitHub.
2. Menu **File → Add local repository…** e escolha a pasta do projeto
   (a que tem o arquivo `package.json` dentro, normalmente `site-igreja-cristo-em-itu`).
3. Ele vai avisar que a pasta não é um repositório e oferecer **"create a repository"**.
   Aceite. Deixe o nome como `site-igreja-cristo-em-itu` e clique em **Create repository**.
4. No topo aparece **Publish repository**. Clique e **desmarque** a opção
   "Keep this code private" (o site precisa ser público para o Cloudflare ler de graça).
5. Pronto: o projeto está no GitHub.

**Importante:** o arquivo `.gitignore` (que já vem no projeto) impede que a pasta
`node_modules` e a pasta `dist` sejam enviadas. Se o GitHub Desktop mostrar milhares de
arquivos, é sinal de que o `.gitignore` não está na pasta — me avise.

### Alternativa sem instalar nada

No site do GitHub: **New repository** → nome `site-igreja-cristo-em-itu` → Public →
Create. Depois, na tela do repositório, clique em **uploading an existing file** e arraste
**o conteúdo da pasta do projeto** (menos `node_modules` e `dist`) e confirme.

---

## Etapa 2 — Publicar no Cloudflare Pages (endereço de teste)

1. Entre em dash.cloudflare.com e, no menu lateral, abra **Workers & Pages**.
2. Clique em **Create** → aba **Pages** → **Connect to Git**.
3. Autorize o Cloudflare a acessar o GitHub e escolha o repositório do site.
4. Na tela de configuração de build, preencha:
   - **Framework preset**: `Astro` (se não existir mais, escolha `None`)
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Production branch**: `main`
5. Clique em **Save and Deploy**. A primeira construção leva de 1 a 3 minutos.
6. No fim aparece um endereço tipo `site-igreja-cristo-em-itu.pages.dev`.
   **Esse é o site no ar** — mande para a liderança testar.

A partir daqui, toda alteração salva no GitHub gera uma nova publicação automática.

---

## Etapa 3 — Usar o domínio cristoemitu.com.br

Atenção: o domínio está registrado no Registro.br e hoje usa os servidores de DNS da
DreamHost (`ns1/ns2/ns3.dreamhost.com`). Para o Cloudflare controlar o domínio, é preciso
trocar esses servidores — e isso só pode ser feito com o login do Registro.br.

1. No Cloudflare, clique em **Add a site**, digite `cristoemitu.com.br` e escolha o plano
   **Free**.
2. O Cloudflare mostra dois endereços de nameserver, algo como
   `ada.ns.cloudflare.com` e `bob.ns.cloudflare.com`. **Anote os dois.**
3. Entre no Registro.br com o login do titular, abra o domínio e vá em
   **DNS → Alterar servidores DNS**. Troque os três endereços da DreamHost pelos dois do
   Cloudflare. Salve.
4. A propagação leva de minutos a algumas horas. O Cloudflare avisa por e-mail quando o
   domínio estiver ativo.
5. De volta ao Cloudflare Pages, abra o projeto → **Custom domains** → **Set up a domain**
   e adicione `cristoemitu.com.br`. Repita para `www.cristoemitu.com.br`.
   O próprio Cloudflare cria os registros de DNS necessários.

**Antes de trocar os nameservers**, confirme se o domínio tem e-mail em uso (contas
@cristoemitu.com.br). Se tiver, os registros de e-mail precisam ser recriados no Cloudflare
antes da troca, senão o e-mail para de funcionar. Hoje o domínio não tem nenhum registro
apontado, então provavelmente não há e-mail próprio — mas vale confirmar.

---

## Depois de publicado

- **Formulários**: ainda estão com o código de exemplo do Formspree. Enquanto não
  configurados, eles não enviam e-mail. Crie as contas em formspree.io e me passe as URLs.
- **Painel administrativo**: é a próxima etapa. Ele funciona em cima do repositório do
  GitHub criado na Etapa 1, por isso a ordem importa.

---

## Problemas comuns

| Sintoma | Causa provável | O que fazer |
|---|---|---|
| Build falha com "command not found" | versão do Node | No Cloudflare, em Settings → Environment variables, crie `NODE_VERSION` = `22` e refaça o deploy |
| Site abre sem estilo (só texto) | pasta de saída errada | Confirme que o Build output directory é `dist` |
| 404 nas páginas internas | pasta de saída errada | mesma correção acima |
| Domínio não abre depois de 24h | nameservers ainda propagando | confira no Registro.br se os dois endereços do Cloudflare foram salvos |
