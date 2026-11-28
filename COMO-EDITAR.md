# Como editar o site

O site é feito com **Astro**. Tudo o que você precisa trocar no dia a dia está em dois lugares.

## 1. Textos, horários e contatos

Arquivo: `src/data/conteudo.js`

É uma lista organizada por assunto. Cada item tem um comentário `EXEMPLO` quando o
conteúdo é provisório. Troque apenas o texto entre aspas.

| O que você quer mudar | Trecho do arquivo |
| --- | --- |
| Nome, endereço, telefone, e-mail, redes | `igreja` |
| Frase da abertura e versículo | `hero` |
| Horários, duração e público dos cultos | `cultos` |
| Valores da igreja | `valores` |
| Pilares da fé | `pilares` |
| Como é o culto (o que esperar) | `experiencia` |
| Orientações para a primeira visita | `primeiraVisita` |
| Estacionamento, transporte, acessibilidade | `acesso` |
| História | `historia` |
| Missão e visão | `missao`, `visao` |
| Nomes e funções da liderança | `lideranca` |
| Ministérios e frentes de serviço | `ministerios` |
| Mensagens/pregações | `mensagens` |
| Séries de estudo | `series` |
| Como acompanhar o culto online | `passosOnline` |
| Fotos da galeria | `galeria` |
| Perguntas frequentes | `duvidas` |
| Horários da secretaria | `atendimento` |

Ao adicionar uma mensagem nova, copie um bloco de `mensagens` e mude título, data
(ano-mês-dia), preletor, texto, link e tema. A mais recente pode ficar no topo.

## 2. Fotos

Pasta: `public/images/`

Coloque os arquivos com os mesmos nomes para substituir sem mexer no código:

- `logo.png` — logo da igreja (fundo transparente)
- `hero.jpg` — foto de abertura (interior da igreja)
- `fachada.jpg` — fachada
- `comunidade.jpg` — pessoas conversando
- `louvor.jpg` — momento de louvor
- `congregacao.jpg` — igreja reunida
- `infantil.jpg` — ministério infantil
- `acao-social.jpg` — doações / ação social
- `estudo.jpg` — estudo bíblico em grupo

Todas as fotos atuais são ilustrativas (geradas por computador) e devem ser trocadas
pelas fotos reais da igreja.

## 3. Ver o site no seu computador

```bash
npm install
npm run dev
```

Abra o endereço que aparecer no terminal (normalmente http://localhost:4321).

## 4. Formulários (contato, oração e aviso de visita)

Hoje o site avisa a pessoa para usar o e-mail, porque o envio ainda não está ligado.
Para ativar:

1. Crie uma conta gratuita em https://formspree.io
2. Crie três formulários (mensagem, oração e visita) e copie os endereços.
3. Em `src/data/conteudo.js`, cole os endereços em `formularios` no lugar de `SEU-CODIGO`.
   O formulário de visita em `src/pages/visite.astro` usa o mesmo endereço placeholder —
   troque lá também.

## 5. Publicar

O domínio `cristoemitu.com.br` já é da igreja. O caminho recomendado é publicar no
Cloudflare Pages (gratuito) e apontar o domínio para lá.
