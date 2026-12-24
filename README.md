<p align="center">
  <img src="extension/icons/icon128.png" alt="Ícone do Huggy Modern UI" width="96">
</p>

# Huggy Modern UI

**Deixe a Huggy mais bonita, legível e agradável de usar.** Extensão para **Google Chrome** (e Edge, Brave e outros navegadores Chromium) que renova a interface da [Huggy](https://www.huggy.app) com **modo claro e modo escuro**, balões de chat modernos, forma de onda nos áudios e relatórios no mesmo padrão visual.

Ela só atua nas páginas da Huggy (`huggy.app`) e **não coleta nem envia nenhum dado**.

> Versão atual: **1.2.0** · [Baixar a extensão (.zip)](Huggy-Modern-UI.zip) · [Instalar em 3 passos](#instalação-rápida-windows)

## Destaques

- 🌙 **Modo escuro e claro**, com interruptor no menu lateral (a escolha fica salva no navegador) e textos revisados para ficarem legíveis nos dois temas.
- 💬 **Chat moderno**: balões bem arredondados (estilo WhatsApp), cards de conversa, busca com filtros redesenhados, campo de mensagem arredondado, modais com efeito acrílico e painéis do menu lateral direito (detalhes, contato, histórico, iniciar conversa e equipe) no tema.
- 🎧 **Forma de onda nos áudios**: veja silêncios e trechos estourados (em vermelho) antes de dar play. O balão cresce com a duração do áudio, até um limite.
- 👥 **Contatos** em **tabela ou cards**, botão **Ocultar sem nome** e colunas Organizações/Grupos ocultas.
- 📊 **Analítico** com menu fixo no tema, tabelas, filtros e mapa de calor legíveis no escuro.
- 🏠 **Página inicial** com fundo em pattern e cards com leve efeito 3D.
- 🔐 **Tela de login** renovada, com interruptor de tema e card de novidades da extensão.
- ✨ **Animações suaves** em menus, janelas, mensagens novas e troca de tema (desligadas se o sistema pede menos movimento).
- 🔤 Fonte *Plus Jakarta Sans* em toda a interface.

---

## Instalação rápida (Windows)

1. Nesta página, clique no botão verde **Code** → **Download ZIP** e extraia o arquivo (ou use `git clone`).
2. Dê dois cliques em **`Instalar-Huggy-Modern-UI.bat`**. Ele copia a extensão para uma pasta fixa do seu usuário, copia o caminho dessa pasta e abre o Chrome em `chrome://extensions`.
3. No Chrome: ligue **Modo do desenvolvedor** (canto superior direito) → **Carregar sem compactação** → cole o caminho com `Ctrl+V` → **Selecionar pasta**.

Pronto: abra a [Huggy](https://www.huggy.app) (ou atualize com `F5`) e use o interruptor de sol e lua no menu lateral esquerdo para trocar o tema.

> Se o repositório for privado, é preciso estar logado no GitHub com uma conta que tenha acesso à organização.

Precisa de mais detalhes ou usa macOS/Linux? Veja o [passo a passo completo](#instalação-passo-a-passo).

---

## Instalação passo a passo

Funciona no **Google Chrome**, **Microsoft Edge**, **Brave** e outros navegadores baseados em Chromium, em Windows, macOS e Linux. O instalador `.bat` é só para Windows; nos outros sistemas, use o caminho manual.

### Opção 1 — Instalador para Windows (mais fácil)

1. **Baixe o repositório.** Nesta página, clique no botão verde **Code** → **Download ZIP**. (Com git: `git clone https://github.com/ChromeExtensionsETECC/Extensao_Huggy.git`.)
2. **Extraia o ZIP.** Clique com o botão direito no arquivo → **Extrair tudo…**. Pode ser em qualquer pasta, ela só é usada na instalação.
3. **Execute o instalador.** Dentro da pasta extraída, dê dois cliques em `Instalar-Huggy-Modern-UI.bat`.
   - O Windows pode mostrar um aviso por ser um arquivo baixado: clique em **Mais informações** → **Executar mesmo assim**. O script só copia a pasta `extension` para `C:\Users\<seu usuário>\Extensoes\Huggy-Modern-UI`, copia esse caminho para a área de transferência e abre o Chrome; você pode abri-lo no Bloco de Notas antes para conferir.
4. **No Chrome (ele abre em `chrome://extensions`):**
   1. Ligue a chave **Modo do desenvolvedor**, no canto superior direito.
   2. Clique em **Carregar sem compactação**.
   3. Na janela que abrir, clique na barra de endereço da janela, cole o caminho com `Ctrl+V`, tecle Enter e clique em **Selecionar pasta**.
5. **Confira.** O cartão **Huggy Modern UI 1.2.0**, com o ícone roxo e rosa, aparece na lista, ativado.
6. **Use.** Abra a [Huggy](https://www.huggy.app) (ou atualize com `F5`). Para trocar o tema, use o interruptor de sol e lua no menu lateral esquerdo, logo acima do ícone de ajuda.

> A pasta `C:\Users\<seu usuário>\Extensoes\Huggy-Modern-UI` **não pode ser apagada nem movida** depois: o Chrome lê a extensão diretamente dela. A pasta que você baixou e extraiu no passo 2 pode ser apagada.

### Opção 2 — Instalação manual (qualquer sistema)

1. Baixe o [`Huggy-Modern-UI.zip`](Huggy-Modern-UI.zip): abra o arquivo no GitHub e clique em **Download raw file** (ícone de seta para baixo, no canto superior direito).
2. Extraia em um lugar **fixo**, por exemplo `C:\Extensoes\Huggy-Modern-UI` (Windows) ou `~/Extensoes/Huggy-Modern-UI` (macOS e Linux).
3. No navegador, abra `chrome://extensions` (no Edge, `edge://extensions`; no Brave, `brave://extensions`).
4. Ligue o **Modo do desenvolvedor**.
5. Clique em **Carregar sem compactação** e selecione a pasta extraída, **a que contém o arquivo `manifest.json`** (não uma pasta acima dela).
6. Confira o cartão **Huggy Modern UI 1.2.0** e atualize a página da Huggy com `F5`.

### Opção 3 — Direto da pasta do repositório (para quem desenvolve)

Clone o repositório e, em `chrome://extensions`, use **Carregar sem compactação** apontando para a pasta [`extension/`](extension). Ao editar um arquivo, clique no ícone de recarregar (seta circular) no cartão da extensão e atualize a página da Huggy.

> Se o repositório for privado, é preciso estar logado no GitHub com uma conta que tenha acesso à organização.

---

## Atualizar para uma versão nova

### Pela própria extensão (a partir da 1.1.0)

1. Quando sair uma versão nova, aparece um **selo vermelho** no ícone da extensão (fixe-a na barra: ícone de quebra-cabeça → alfinete). Ou clique no ícone e em **Verificar agora**.
2. No popup, clique em **Atualizar agora**.
3. Na página que abrir, clique em **Atualizar agora**. Na **primeira vez** o Chrome pede a pasta da extensão: escolha **a mesma pasta que você carregou em `chrome://extensions`** (a que tem o `manifest.json`) e confirme em **Editar arquivos**. Nas próximas vezes a pasta fica lembrada (o Chrome pode pedir a confirmação de novo).
4. A extensão baixa a versão nova do GitHub, grava os arquivos nessa pasta e se recarrega. Atualize a página da Huggy (`F5`).

> Quem está na 1.0.x precisa atualizar **uma última vez** pelo jeito antigo abaixo.

### Pelo instalador ou manualmente

- **Pelo instalador:** baixe o repositório de novo, execute `Instalar-Huggy-Modern-UI.bat` outra vez e, em `chrome://extensions`, clique no ícone de recarregar (seta circular) no cartão da extensão.
- **Manualmente:** extraia o `.zip` novo por cima da pasta antiga (com o Chrome fechado), recarregue a extensão em `chrome://extensions` e atualize a página da Huggy (`F5`).

## Remover

Em `chrome://extensions`, clique em **Remover** no cartão da extensão.

## Versões disponíveis

| Versão | Data | Download | Manual |
|--------|------|----------|--------|
| **1.2.0** (mais recente) | 24/12/2026 | [`Huggy-Modern-UI-v1.2.0.zip`](downloads/v1.2.0/Huggy-Modern-UI-v1.2.0.zip) | [`manual_resumido.txt`](downloads/v1.2.0/manual_resumido.txt) |
| **1.1.2** | 12/12/2026 | [`Huggy-Modern-UI-v1.1.2.zip`](downloads/v1.1.2/Huggy-Modern-UI-v1.1.2.zip) | [`manual_resumido.txt`](downloads/v1.1.2/manual_resumido.txt) |
| **1.1.1** | 12/12/2026 | [`Huggy-Modern-UI-v1.1.1.zip`](downloads/v1.1.1/Huggy-Modern-UI-v1.1.1.zip) | [`manual_resumido.txt`](downloads/v1.1.1/manual_resumido.txt) |
| **1.1.0** | 12/12/2026 | [`Huggy-Modern-UI-v1.1.0.zip`](downloads/v1.1.0/Huggy-Modern-UI-v1.1.0.zip) | [`manual_resumido.txt`](downloads/v1.1.0/manual_resumido.txt) |
| **1.0.1** | 12/12/2026 | [`Huggy-Modern-UI-v1.0.1.zip`](downloads/v1.0.1/Huggy-Modern-UI-v1.0.1.zip) | [`manual_resumido.txt`](downloads/v1.0.1/manual_resumido.txt) |
| **1.0.0** | 12/12/2026 | [`Huggy-Modern-UI-v1.0.0.zip`](downloads/v1.0.0/Huggy-Modern-UI-v1.0.0.zip) | [`manual_resumido.txt`](downloads/v1.0.0/manual_resumido.txt) |
| 0.3.0 | 12/12/2026 | [`Huggy-Modern-UI-v0.3.0.zip`](downloads/v0.3.0/Huggy-Modern-UI-v0.3.0.zip) | [`manual_resumido.txt`](downloads/v0.3.0/manual_resumido.txt) |
| 0.2.0 | 28/11/2026 | [`Huggy-Modern-UI-v0.2.0.zip`](downloads/v0.2.0/Huggy-Modern-UI-v0.2.0.zip) | [`manual_resumido.txt`](downloads/v0.2.0/manual_resumido.txt) |
| 0.1.0 | 25/11/2026 | [`Huggy-Modern-UI-v0.1.0.zip`](downloads/v0.1.0/Huggy-Modern-UI-v0.1.0.zip) | [`manual_resumido.txt`](downloads/v0.1.0/manual_resumido.txt) |

O arquivo [`Huggy-Modern-UI.zip`](Huggy-Modern-UI.zip), na raiz do repositório, é sempre uma cópia da versão mais recente. Cada versão fica em `downloads/vX.Y.Z/`, com o `.zip` daquela versão e o seu `manual_resumido.txt`.

## Tecnologias (stack)

A extensão é propositalmente simples: **sem build, sem dependências e sem servidor**. O código que está na pasta `extension/` é o código que o navegador executa.

| Camada | O que é usado |
|--------|---------------|
| Plataforma | **Extensão Chrome Manifest V3**, só com *content scripts* (permissões mínimas: `storage` e `alarms`; sem acesso a abas ou histórico) |
| Linguagens | **JavaScript** puro (ES2020+, sem frameworks) e **CSS** puro |
| Tema claro e escuro | Variáveis CSS (`--hg-*`) trocadas por um atributo `data-hg-theme` no `<html>`; escolha salva em `localStorage` e `chrome.storage` |
| Seletores modernos | `:is()`, `:has()`, `:not()` e `[class*=…]` (a Huggy gera nomes de classe com hash, que mudam a cada deploy) |
| Reagir à página | `MutationObserver`, porque a Huggy é uma aplicação de página única que redesenha a tela o tempo todo |
| Forma de onda dos áudios | **Web Audio API** (`decodeAudioData`) para analisar o áudio e **Canvas 2D** para desenhar a onda; `fetch` na mesma URL que a Huggy já usa |
| Tipografia | *Plus Jakarta Sans*, incluída na extensão (licença OFL em `fonts/OFL.txt`) |
| Ícone | Gerado com **Python** (Pillow e NumPy): degradê, brilho de vidro, sombra e profundidade |
| Versionamento e distribuição | **Git** e **GitHub**; pacotes `.zip` por versão em `downloads/` e instalador `.bat` para Windows |

Arquivos principais de `extension/`:

| Arquivo | Função |
|---------|--------|
| `manifest.json` | Declaração da extensão, ícones, páginas em que atua e ordem dos scripts |
| `content.css` | Tema claro e escuro do painel (home, contatos, chat, modais, Analítico) |
| `popup.html`, `popup.js`, `popup.css` | Popup da extensão: versão instalada e aviso de atualização |
| `background.js` | Service worker: verifica o GitHub a cada 6 h e mostra o selo no ícone |
| `update-core.js`, `update.html`, `update.js` | Lógica de versão, leitura do `.zip` e página que grava a atualização na pasta da extensão (File System Access API) |
| `motion.css`, `motion.js` | Animações do painel e entrada das mensagens novas |
| `fonts.css`, `fonts/` | Fonte *Plus Jakarta Sans* e a licença dela |
| `ui.css` | Base visual do popup e da página de atualização |
| `theme.js` | Interruptor de tema no menu lateral e persistência da escolha |
| `contacts.js` | Contatos em tabela ou cards e botão "Ocultar sem nome" |
| `audio-wave.js` | Forma de onda dos áudios do chat (silêncio e estouro) |
| `login.css`, `login.js`, `changelog.js` | Tela de login renovada e card "Novidades" |
| `icons/` | Ícones de 16, 32, 48 e 128 px |

## Inteligência artificial

- **A extensão não usa IA ao ser executada.** Ela roda 100% no seu navegador e não chama nenhuma API de modelo de linguagem.
- **Desenvolvimento assistido por IA:** as versões **0.3.0**, **1.0.0**, **1.0.1**, **1.1.0**, **1.1.1** e **1.1.2** foram desenvolvidas com o **Claude Code** (aplicativo desktop da Anthropic), usando o modelo **Claude Sonnet 5.5** (`claude-sonnet-5-5`); a **1.2.0**, com o **Claude Opus 5.6** (`claude-opus-5-6`). A IA ajudou a inspecionar a página da Huggy no navegador, medir o contraste dos textos, escrever e testar o CSS e o JavaScript, gerar o ícone e preparar os pacotes. O produto final foi conferido visualmente na própria Huggy.
- Os testes foram feitos por inspeção da página aberta (contraste de cores, capturas de tela e execução do código na página), sem suíte de testes automatizados.

## Estrutura do repositório

```text
Extensao_Huggy/
├── extension/                       # a extensão (esta pasta pode ser carregada direto no Chrome)
├── downloads/                       # pacote .zip e manual de cada versão (vX.Y.Z)
├── Huggy-Modern-UI.zip              # cópia da versão mais recente
├── Instalar-Huggy-Modern-UI.bat     # instalador para Windows
├── CHANGELOG.md                     # histórico completo de mudanças
└── README.md
```

## Changelog

Resumo das últimas versões. O histórico completo está em [`CHANGELOG.md`](CHANGELOG.md).

### 1.2.0 — 24/12/2026
- Visual refinado e animações suaves em menus, janelas, mensagens novas e troca de tema.
- Botão **Ações** das mensagens visível nos dois temas.
- Extensão mais leve em Contatos e em conversas com muitos áudios.

### 1.1.2 — 12/12/2026
- Botão **Atualizar agora** mais robusto: erros aparecem na tela e há link para baixar o `.zip`.

### 1.1.1 — 12/12/2026
- Corrigido o texto ilegível no campo de mensagem do chat (tema escuro).

### 1.1.0 — 12/12/2026
- Popup da extensão com aviso de versão nova e botão **Atualizar agora**, sem precisar baixar a pasta no GitHub.

### 1.0.1 — 12/12/2026
- Corrigido o modal "Enviar modelo de mensagem" no tema escuro: busca e campos das variáveis sem caixa sobreposta, hover e item selecionado da lista, textos e pré-visualização legíveis.

### 1.0.0 — 12/12/2026
- Primeira versão estável.
- Analítico renovado no tema escuro: menu lateral, tabelas, filtros e mapa de calor; o menu fica fixo ao rolar a página.
- Descrição da extensão mais clara e ícone mantido.
- Instalação simplificada: instalador para Windows (`Instalar-Huggy-Modern-UI.bat`) e `Huggy-Modern-UI.zip` sempre atualizado na raiz.

### 0.3.0 — 12/12/2026
- Forma de onda nos áudios do chat, mostrando silêncios e trechos estourados antes do play; o balão cresce com a duração do áudio, até um limite.
- Balões do chat mais arredondados, no estilo do WhatsApp novo.
- Textos ilegíveis do tema escuro corrigidos (contatos, chat e menu lateral direito).
- Ícone da extensão.

### 0.2.0 — 28/11/2026
- Tela de login renovada, com visual moderno e temas claro e escuro.
- Interruptor de tema direto na tela de login (sem escolha salva, ela segue o tema do sistema).
- Card "Novidades da extensão" na tela de login, com o histórico de versões.

### 0.1.0 — 25/11/2026
- Modo escuro com interruptor no menu lateral.
- Home, contatos e chats com visual renovado.
- Contatos em cards ou tabela e botão "Ocultar sem nome".
- Chat: busca, balões, campo de mensagem e modais redesenhados.

---

## Problemas comuns

| Sintoma | O que fazer |
|---------|-------------|
| Nada mudou na Huggy | Atualize a página (`F5`) e confira, em `chrome://extensions`, se a extensão está **ativada**. |
| Continua igual à versão antiga | Confirme que a versão no cartão da extensão em `chrome://extensions` é a **1.2.0** e clique em recarregar. |
| Erro *"Arquivo de manifesto ausente ou ilegível"* | Você selecionou a pasta errada. Escolha a pasta que contém o `manifest.json` diretamente, não uma pasta acima dela. |
| A extensão sumiu depois de mover a pasta | Carregue-a novamente (passo 3 da instalação). |
| O instalador `.bat` não abriu o Chrome | Abra `chrome://extensions` manualmente; o caminho da pasta já está copiado (`Ctrl+V`). |
| O Windows avisou sobre o arquivo `.bat` | Ele só copia a pasta `extension` para `%USERPROFILE%\Extensoes\Huggy-Modern-UI` e abre o Chrome; pode abrir o arquivo no Bloco de Notas para conferir. |
| Algo ficou estranho depois de uma atualização da Huggy | A extensão depende de nomes internos da página, que a Huggy pode mudar. Avise quem mantém a extensão para ajustar. |

## Privacidade

- Não coleta, armazena em servidores nem envia dados.
- Só atua em `huggy.app`.
- Na tela de login, só muda o visual: **não lê nem guarda e-mail ou senha**.
- Os áudios do chat são analisados (forma de onda) apenas no seu navegador, a partir do mesmo arquivo que a Huggy já carrega para tocá-los.
- Guarda no próprio navegador apenas suas preferências (tema, modo de visualização de contatos e card de novidades recolhido).
- Requisição adicional: a verificação de versão em `raw.githubusercontent.com` (somente leitura, sem enviar nenhum dado seu).
- A atualização só grava arquivos na pasta que **você** escolher, e só depois de você clicar em **Atualizar agora**.
