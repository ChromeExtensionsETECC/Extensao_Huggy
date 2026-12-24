var $ = function (id) { return document.getElementById(id); };
var cur = chrome.runtime.getManifest().version;
$('ver').textContent = 'Versão instalada: ' + cur;
$('repo').href = HG_REPO_URL;
$('changes').href = HG_REPO_URL + '/blob/main/CHANGELOG.md';
document.querySelectorAll('a').forEach(function (a) { a.target = '_blank'; });

// texto com partes em negrito, sem innerHTML: o número da versão vem da internet
function escrever(box, partes) {
  box.replaceChildren.apply(box, partes.map(function (t, i) {
    if (i % 2 === 0) return document.createTextNode(t);
    var b = document.createElement('b'); b.textContent = t; return b;
  }));
}

function mostrar(info) {
  var box = $('status');
  if (info.available) {
    box.className = 'card new';
    escrever(box, ['Nova versão disponível: ', info.latest, '. Você está na ' + info.current + '.']);
    $('update').hidden = false;
  } else {
    box.className = 'card ok';
    escrever(box, ['Você está na versão mais recente (', info.current, ').']);
    $('update').hidden = true;
  }
}

async function verificar() {
  $('status').className = 'card'; $('status').textContent = 'Verificando atualizações…';
  $('check').disabled = true; $('check').textContent = 'Verificando…';
  try { mostrar(await hgCheck()); }
  catch (e) { $('status').className = 'card err'; $('status').textContent = 'Não consegui consultar o GitHub (' + e.message + '). Verifique a internet e tente de novo.'; }
  $('check').disabled = false; $('check').textContent = 'Verificar agora';
}

$('check').onclick = verificar;
$('update').onclick = function () {
  chrome.tabs.create({ url: chrome.runtime.getURL('update.html') }).then(function () { window.close(); }, function (e) {
    $('status').className = 'card err'; $('status').textContent = 'Não consegui abrir a página de atualização: ' + e.message;
  });
};

chrome.storage.local.get('hgUpdate').then(function (s) {
  var u = s.hgUpdate;
  if (u) { u.current = cur; u.available = hgCompare(u.latest, cur) > 0; mostrar(u); }
  if (!u || Date.now() - u.checkedAt > 3600000) verificar();
});
