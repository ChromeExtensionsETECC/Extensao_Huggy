# Changelog

Todas as mudanças relevantes da extensão **Huggy Modern UI** ficam neste arquivo.
O formato segue o [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e as versões seguem o [Versionamento Semântico](https://semver.org/lang/pt-BR/).

O mesmo histórico aparece dentro da extensão, no card "Novidades" da tela de login (`extension/changelog.js`).

## [1.2.0] — 2026-12-24

### Adicionado
- **Animações suaves** nas mensagens novas, janelas, contatos, tela de login e troca de tema; menus suspensos abrem com um desenrolar leve. Tudo é desligado quando o sistema pede menos movimento.
- Barra de progresso na página de atualização.

### Alterado
- Visual refinado nos dois temas: sombras e fundo do chat mais leves, textos de apoio mais legíveis.
- O tema escolhido no login agora vale também no painel.
- A fonte *Plus Jakarta Sans* vem dentro da extensão, sem requisição ao Google Fonts.

### Corrigido
- **Botão "Ações"** ao lado das mensagens (e as opções do menu dele) voltou a ficar visível nos temas claro e escuro.
- Contatos: a tela era redesenhada sem parar, mesmo sem uso.
- Áudios: a extensão não guarda mais o áudio inteiro na memória, só o desenho da onda.
- Link para baixar o `.zip` na página de atualização.

## [1.1.2] — 2026-12-12

### Corrigido
- **Atualizar agora**: o botão podia "piscar" sem fazer nada. Agora o pedido da pasta é feito direto no clique, qualquer erro aparece escrito na tela e há um link para baixar o `.zip` se a atualização automática falhar.
- Popup: se a página de atualização não abrir, mostra o motivo.

## [1.1.1] — 2026-12-12

### Corrigido
- **Campo de mensagem do chat** no tema escuro: o texto digitado (e a mensagem, anotação ou resposta em edição) ficava com a mesma cor do fundo e não dava para ler.

## [1.1.0] — 2026-12-12

### Adicionado
- **Popup da extensão** (clique no ícone): mostra a versão instalada, consulta o GitHub e tem o botão **Verificar agora**.
- **Aviso de versão nova**: selo vermelho no ícone da extensão e banner no popup. A verificação é automática, a cada 6 horas e ao abrir o navegador.
- **Atualizar agora**: página `update.html` que baixa `Huggy-Modern-UI.zip` do GitHub, grava os arquivos na pasta da extensão e recarrega sozinha. Na primeira vez o Chrome pede para escolher a pasta da extensão; depois ela fica lembrada.
- Permissões `storage` e `alarms` e acesso a `raw.githubusercontent.com/ChromeExtensionsETECC` (somente leitura do repositório).

### Observação
- Quem está na 1.0.x precisa atualizar **uma última vez** do jeito antigo (instalador ou `.zip`). Daí em diante, as atualizações são pelo popup.

## [1.0.1] — 2026-12-12

### Corrigido
- **Modal "Enviar modelo de mensagem"** no tema escuro: o campo de busca e os campos das variáveis (`{{1}}`, `{{2}}`) mostravam uma caixa sobre a outra, misturando claro e escuro.
- Hover e item selecionado da lista de modelos (antes ficavam brancos) e cor do título, do nome do modelo e dos rótulos.
- Texto da pré-visualização da mensagem, que aparecia cinza-claro sobre o balão branco.

## [1.0.0] — 2026-12-12

Primeira versão estável.

### Adicionado
- **Analítico** no tema escuro: menu lateral escuro e translúcido, com item ativo em violeta.
- Menu lateral do Analítico **fixo na tela** ao rolar a página.
- Instalador para Windows (`Instalar-Huggy-Modern-UI.bat`) e `Huggy-Modern-UI.zip` na raiz, sempre com a versão mais recente.
- `CHANGELOG.md` e README com stack, uso de IA e instalação passo a passo.

### Alterado
- Descrição da extensão mais clara (manifest e README).
- `homepage_url` no manifest, apontando para este repositório.

### Corrigido
- Faixa cinza clara atrás dos filtros nos relatórios (Tempo de atendimento, Tempo de espera, Satisfação).
- Coluna "Agente" com fundo branco e texto invisível nas tabelas de Desempenho e Tempos da equipe.
- Valor "Todos" dos seletores, botão desabilitado e células brancas do mapa de calor ("Frequência") no escuro.

## [0.3.0] — 2026-12-12

### Adicionado
- **Forma de onda nos áudios do chat**: mostra silêncios e trechos estourados (em vermelho) antes do play, com a parte já tocada destacada. O balão cresce com a duração do áudio, entre 64 e 220 px.
- **Ícone** da extensão (3D, com brilho).

### Alterado
- Balões do chat mais arredondados, no estilo do WhatsApp novo.

### Corrigido
- Textos ilegíveis no tema escuro: Contatos (título, busca, "Ocultar sem nome", contador), chat (nome do contato, "Hoje", avisos, texto dos balões claros de agente, robô e anotação, áudio) e menu lateral direito (campo de ID e tooltips).

## [0.2.0] — 2026-11-28

### Adicionado
- Tela de login renovada, com visual moderno e temas claro e escuro.
- Interruptor de tema na tela de login (sem escolha salva, ela segue o tema do sistema).
- Card "Novidades da extensão" na tela de login, com o histórico de versões.

## [0.1.0] — 2026-11-25

Primeira versão.

### Adicionado
- Modo escuro com interruptor no menu lateral.
- Home, contatos e chats com visual renovado.
- Contatos em cards ou tabela e botão "Ocultar sem nome".
- Chat: busca, balões, campo de mensagem e modais redesenhados.

[1.1.2]: https://github.com/ChromeExtensionsETECC/Extensao_Huggy/compare/153ba8e...HEAD
[1.1.1]: https://github.com/ChromeExtensionsETECC/Extensao_Huggy/compare/bba2100...153ba8e
[1.1.0]: https://github.com/ChromeExtensionsETECC/Extensao_Huggy/compare/fdaace8...bba2100
[1.0.1]: https://github.com/ChromeExtensionsETECC/Extensao_Huggy/compare/ca7d1d3...fdaace8
[1.0.0]: https://github.com/ChromeExtensionsETECC/Extensao_Huggy/compare/4fb96fb...c1ee8d7
[0.3.0]: https://github.com/ChromeExtensionsETECC/Extensao_Huggy/commit/4fb96fb
