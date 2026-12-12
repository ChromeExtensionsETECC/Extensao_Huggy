var $ = function (id) { return document.getElementById(id); };
var cur = chrome.runtime.getManifest().version;
$('ver').textContent = 'Versão instalada: ' + cur;
$('repo').href = HG_REPO_URL;
$('changes').href = HG_REPO_URL + '/blob/main/CHANGELOG.md';
document.querySelectorAll('a').forEach(function (a) { a.target = '_blank'; });

function mostrar(info) {
  var box = $('status');
  if (info.available) {
    box.className = 'card new';
    box.innerHTML = '🎉 Nova versão disponível: <b>' + info.latest + '</b><br>Você está na ' + info.current + '.';
    $('update').hidden = false;
  } else {
    box.className = 'card ok';
    box.innerHTML = '✅ Você está na versão mais recente (<b>' + info.current + '</b>).';
    $('update').hidden = true;
  }
}

async function verificar() {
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
