<p align="center">
  <img src="extension/icons/icon128.png" alt="Ícone do Huggy Modern UI" width="96">
</p>

# Huggy Modern UI

**Deixe a Huggy mais bonita, legível e agradável de usar.** Extensão para **Google Chrome** (e Edge, Brave e outros navegadores Chromium) que renova a interface da [Huggy](https://www.huggy.app) com **modo claro e modo escuro**, balões de chat modernos, forma de onda nos áudios e relatórios no mesmo padrão visual.

Ela só atua nas páginas da Huggy (`huggy.app`) e **não coleta nem envia nenhum dado**.

> Versão atual: **1.0.0** · [Baixar a extensão (.zip)](Huggy-Modern-UI.zip) · [Instalar em 3 passos](#instalação-rápida-windows)

## Destaques

- 🌙 **Modo escuro e claro**, com interruptor no menu lateral (a escolha fica salva no navegador) e textos revisados para ficarem legíveis nos dois temas.
- 💬 **Chat moderno**: balões bem arredondados (estilo WhatsApp), cards de conversa, busca com filtros redesenhados, campo de mensagem arredondado, modais com efeito acrílico e painéis do menu lateral direito (detalhes, contato, histórico, iniciar conversa e equipe) no tema.
- 🎧 **Forma de onda nos áudios**: veja silêncios e trechos estourados (em vermelho) antes de dar play. O balão cresce com a duração do áudio, até um limite.
- 👥 **Contatos** em **tabela ou cards**, botão **Ocultar sem nome** e colunas Organizações/Grupos ocultas.
- 📊 **Analítico** com menu fixo no tema, tabelas, filtros e mapa de calor legíveis no escuro.
- 🏠 **Página inicial** com fundo em pattern e cards com leve efeito 3D.
- 🔐 **Tela de login** renovada, com interruptor de tema e card de novidades da extensão.
- 🔤 Fonte *Plus Jakarta Sans* em toda a interface.

---

## Instalação rápida (Windows)

1. Nesta página, clique no botão verde **Code** → **Download ZIP** e extraia o arquivo (ou use `git clone`).
2. Dê dois cliques em **`Instalar-Huggy-Modern-UI.bat`**. Ele copia a extensão para uma pasta fixa do seu usuário, copia o caminho dessa pasta e abre o Chrome em `chrome://extensions`.
3. No Chrome: ligue **Modo do desenvolvedor** (canto superior direito) → **Carregar sem compactação** → cole o caminho com `Ctrl+V` → **Selecionar pasta**.

Pronto: abra a [Huggy](https://www.huggy.app) (ou atualize com `F5`) e use o interruptor de sol e lua no menu lateral esquerdo para trocar o tema.

> Se o repositório for privado, é preciso estar logado no GitHub com uma conta que tenha acesso à organização.

### Prefere instalar manualmente (qualquer sistema)?

1. Baixe o [`Huggy-Modern-UI.zip`](Huggy-Modern-UI.zip) (na página do arquivo, clique em **Download raw file**, o ícone de seta para baixo).
2. Extraia em um lugar **fixo**, por exemplo `C:\Extensoes\Huggy-Modern-UI`.
   **Não apague nem mova essa pasta depois:** o Chrome lê a extensão diretamente dela.
3. Abra `chrome://extensions`, ligue **Modo do desenvolvedor**, clique em **Carregar sem compactação** e selecione a pasta extraída (a que contém o `manifest.json`).

A pasta [`extension/`](extension) deste repositório também já é a extensão pronta para carregar, sem precisar extrair nada.

---

## Atualizar para uma versão nova

- **Pelo instalador:** baixe o repositório de novo, execute `Instalar-Huggy-Modern-UI.bat` outra vez e, em `chrome://extensions`, clique no ícone de recarregar (seta circular) no cartão da extensão.
- **Manualmente:** extraia o `.zip` novo por cima da pasta antiga (com o Chrome fechado), recarregue a extensão em `chrome://extensions` e atualize a página da Huggy (`F5`).

## Remover

Em `chrome://extensions`, clique em **Remover** no cartão da extensão.

## Versões disponíveis

| Versão | Data | Download | Manual |
|--------|------|----------|--------|
| **1.0.0** (mais recente) | 12/12/2026 | [`Huggy-Modern-UI-v1.0.0.zip`](downloads/v1.0.0/Huggy-Modern-UI-v1.0.0.zip) | [`manual_resumido.txt`](downloads/v1.0.0/manual_resumido.txt) |
| 0.3.0 | 12/12/2026 | [`Huggy-Modern-UI-v0.3.0.zip`](downloads/v0.3.0/Huggy-Modern-UI-v0.3.0.zip) | [`manual_resumido.txt`](downloads/v0.3.0/manual_resumido.txt) |
| 0.2.0 | 28/11/2026 | [`Huggy-Modern-UI-v0.2.0.zip`](downloads/v0.2.0/Huggy-Modern-UI-v0.2.0.zip) | [`manual_resumido.txt`](downloads/v0.2.0/manual_resumido.txt) |
| 0.1.0 | 25/11/2026 | [`Huggy-Modern-UI-v0.1.0.zip`](downloads/v0.1.0/Huggy-Modern-UI-v0.1.0.zip) | [`manual_resumido.txt`](downloads/v0.1.0/manual_resumido.txt) |

O arquivo [`Huggy-Modern-UI.zip`](Huggy-Modern-UI.zip), na raiz do repositório, é sempre uma cópia da versão mais recente. Cada versão fica em `downloads/vX.Y.Z/`, com o `.zip` daquela versão e o seu `manual_resumido.txt`.

## Histórico de mudanças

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
| Continua igual à versão antiga | Confirme que a versão no cartão da extensão em `chrome://extensions` é a **1.0.0** e clique em recarregar. |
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
- A única requisição adicional é o carregamento da fonte *Plus Jakarta Sans* do Google Fonts.
