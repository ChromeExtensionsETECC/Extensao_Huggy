var $ = function (id) { return document.getElementById(id); };
var current = chrome.runtime.getManifest().version;

function msg(t, cls) { $('msg').textContent = t; $('msg').className = 'msg ' + (cls || ''); }

// guarda a pasta escolhida (IndexedDB) para as próximas atualizações
function db() {
  return new Promise(function (res, rej) {
    var r = indexedDB.open('hg-update', 1);
    r.onupgradeneeded = function () { r.result.createObjectStore('kv'); };
    r.onsuccess = function () { res(r.result); };
    r.onerror = function () { rej(r.error); };
  });
}
async function kv(op, key, val) {
  var d = await db();
  return new Promise(function (res, rej) {
    var tx = d.transaction('kv', 'readwrite'), st = tx.objectStore('kv');
    var q = op === 'get' ? st.get(key) : st.put(val, key);
    q.onsuccess = function () { res(q.result); };
    q.onerror = function () { rej(q.error); };
  });
}

async function pastaValida(dir) {
  try {
    var f = await (await dir.getFileHandle('manifest.json')).getFile();
    var m = JSON.parse(await f.text());
    return m.name === 'Huggy Modern UI';
  } catch (e) { return false; }
}

var salva = null; // pasta lembrada, carregada ao abrir a página

// Precisa ser chamada direto do clique (o Chrome só abre o seletor/confirmação com gesto do usuário):
// por isso não há nenhum "await" antes do primeiro pedido ao Chrome.
async function obterPasta(forcarEscolha) {
  var dir = forcarEscolha ? null : salva;
  if (dir) {
    var p = await dir.requestPermission({ mode: 'readwrite' }); // retorna 'granted' na hora se já houver permissão
    if (p === 'granted' && await pastaValida(dir)) return dir;
    dir = null;
  }
  if (typeof window.showDirectoryPicker !== 'function') throw new Error('Este navegador não permite escolher a pasta. Use o download manual abaixo.');
  dir = await window.showDirectoryPicker({ id: 'huggy-modern-ui', mode: 'readwrite' });
  if (!(await pastaValida(dir))) throw new Error('Essa não parece ser a pasta da extensão (não achei o manifest.json da Huggy Modern UI). Escolha a pasta que você carregou em chrome://extensions.');
  salva = dir;
  try { await kv('put', 'dir', dir); } catch (e) { /* só não lembra a pasta na próxima vez */ }
  return dir;
}

async function gravar(dir, name, data) {
  var parts = name.split('/'), d = dir;
  for (var i = 0; i < parts.length - 1; i++) d = await d.getDirectoryHandle(parts[i], { create: true });
  var w = await (await d.getFileHandle(parts[parts.length - 1], { create: true })).createWritable();
  await w.write(data);
  await w.close();
}

async function atualizar(forcarEscolha) {
  $('go').disabled = true; $('troca').disabled = true;
  try {
    var dir = await obterPasta(forcarEscolha);
    msg('Baixando a versão nova…');
    var r = await fetch(HG_ZIP_URL, { cache: 'no-store' });
    if (!r.ok) throw new Error('GitHub respondeu ' + r.status);
    var files = await hgUnzip(await r.arrayBuffer());
    var man = files.find(function (f) { return f.name === 'manifest.json'; });
    if (!man) throw new Error('Pacote sem manifest.json.');
    var novo = JSON.parse(new TextDecoder().decode(man.data));
    if (novo.name !== 'Huggy Modern UI') throw new Error('Pacote inesperado.');
    if (hgCompare(novo.version, current) <= 0) throw new Error('O pacote do GitHub (' + novo.version + ') não é mais novo que a versão instalada (' + current + ').');
    msg('Gravando ' + files.length + ' arquivos…');
    // manifest por último: se algo falhar no meio, a extensão antiga continua consistente
    var ordem = files.filter(function (f) { return f !== man; }).concat([man]);
    for (var i = 0; i < ordem.length; i++) await gravar(dir, ordem[i].name, ordem[i].data);
    msg('Pronto! Atualizado para a versão ' + novo.version + '. Recarregando a extensão…', 'ok');
    await chrome.storage.local.remove('hgUpdate');
    setTimeout(function () { chrome.runtime.reload(); }, 1200);
  } catch (e) {
    if (e && e.name === 'AbortError') msg('Seleção de pasta cancelada.');
    else msg('Não foi possível atualizar: ' + (e && e.message || e), 'err');
    $('go').disabled = false; $('troca').disabled = false;
  }
}

$('go').onclick = function () { msg('Abrindo…'); atualizar(false); };
$('troca').onclick = function () { msg('Abrindo…'); atualizar(true); };
// qualquer erro inesperado aparece na tela (antes o botão só "piscava")
window.addEventListener('error', function (ev) { msg('Erro: ' + ev.message, 'err'); });
window.addEventListener('unhandledrejection', function (ev) { msg('Erro: ' + (ev.reason && ev.reason.message || ev.reason), 'err'); });

(async function () {
  try { salva = await kv('get', 'dir'); } catch (e) { salva = null; }
  $('go').disabled = false;
  try {
    var info = await hgCheck();
    if (info.available) {
      $('resumo').innerHTML = 'Versão instalada: <b>' + current + '</b> → nova versão: <b>' + info.latest + '</b>';
    } else {
      $('resumo').innerHTML = 'Você já está na versão mais recente (<b>' + current + '</b>).';
      $('go').disabled = true;
    }
  } catch (e) { $('resumo').textContent = 'Não consegui consultar o GitHub.'; msg(e.message, 'err'); }
  if (salva) $('troca').hidden = false;
})();
