// Histórico de versões mostrado no card "Novidades" da tela de login.
// Ao lançar uma versão: adicione a entrada NO TOPO e atualize o "version" do manifest.json.
// (loaded antes do login.js, no mesmo content script)
window.HG_CHANGELOG = [
  {
    version: '1.2.0',
    date: '2026-12-24',
    title: 'Visual refinado e animações',
    items: [
      'Menus suspensos abrem com um desenrolar suave',
      'Animações suaves nas mensagens novas, janelas, contatos e troca de tema',
      'Botão "Ações" das mensagens enviadas e as opções do menu voltaram a aparecer',
      'Fundo mais leve atrás das mensagens e textos de apoio mais legíveis',
      'O tema escolhido no login agora vale também no painel',
      'Extensão mais leve em Contatos e em conversas com muitos áudios',
      'Atualização com barra de progresso e link do .zip corrigido',
    ],
  },
  {
    version: '1.1.2',
    date: '2026-12-12',
    title: 'Atualização pela extensão mais robusta',
    items: [
      'Botão "Atualizar agora" mostra na tela qualquer erro (antes só piscava)',
      'Escolha da pasta da extensão mais confiável; link para baixar o .zip se algo falhar',
    ],
  },
  {
    version: '1.1.1',
    date: '2026-12-12',
    title: 'Correção no campo de mensagem',
    items: [
      'Campo de mensagem do chat: o texto digitado agora aparece legível no tema escuro',
    ],
  },
  {
    version: '1.1.0',
    date: '2026-12-12',
    title: 'Atualização pela própria extensão',
    items: [
      'Popup da extensão com a versão instalada e botão "Verificar agora"',
      'Aviso (selo no ícone e no popup) quando há versão nova no GitHub',
      'Botão "Atualizar agora": baixa e instala a versão nova sem baixar a pasta manualmente',
    ],
  },
  {
    version: '1.0.1',
    date: '2026-12-12',
    title: 'Correções no modal de mensagem',
    items: [
      'Enviar modelo de mensagem: busca e campos {{1}}, {{2}} sem caixa sobreposta',
      'Lista de modelos com hover e item selecionado no tema escuro',
      'Textos do modal e da pré-visualização legíveis',
    ],
  },
  {
    version: '1.0.0',
    date: '2026-12-12',
    title: 'Primeira versão estável',
    items: [
      'Analítico renovado no tema escuro: menu lateral, tabelas, filtros e mapa de calor',
      'Menu do Analítico fixo na tela ao rolar a página',
      'Descrição e ícone novos; instalação mais simples (instalador para Windows)',
    ],
  },
  {
    version: '0.3.0',
    date: '2026-12-12',
    title: 'Áudios com forma de onda e ajustes no tema escuro',
    items: [
      'Forma de onda nos áudios do chat, com silêncios e trechos estourados',
      'Balão do áudio cresce com a duração, até um limite',
      'Balões do chat mais arredondados, no estilo do WhatsApp novo',
      'Textos ilegíveis do tema escuro corrigidos (contatos, chat e menu lateral)',
      'Ícone da extensão',
    ],
  },
  {
    version: '0.2.0',
    date: '2026-11-28',
    title: 'Tela de login renovada',
    items: [
      'Login com visual moderno e temas claro e escuro',
      'Interruptor de tema direto na tela de login',
      'Card de novidades com o histórico da extensão',
    ],
  },
  {
    version: '0.1.0',
    date: '2026-11-25',
    title: 'Primeira versão',
    items: [
      'Modo escuro com interruptor no menu lateral',
      'Home, contatos e chats com visual renovado',
      'Contatos em cards ou tabela e botão "Ocultar sem nome"',
      'Chat: busca, balões, campo de mensagem e modais redesenhados',
    ],
  },
];

// Onde ver o histórico completo (README do repositório)
window.HG_CHANGELOG_URL = 'https://github.com/ChromeExtensionsETECC/Extensao_Huggy#versões-disponíveis';
