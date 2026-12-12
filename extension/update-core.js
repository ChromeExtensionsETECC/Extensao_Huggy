// Lógica de atualização compartilhada (service worker, popup e página update.html).
// A extensão é instalada "sem compactação", então o Chrome não a atualiza sozinho:
// aqui consultamos o GitHub e, ao atualizar, gravamos os arquivos novos na pasta da extensão.
var HG_REPO = 'ChromeExtensionsETECC/Extensao_Huggy';
var HG_RAW = 'https://raw.githubusercontent.com/' + HG_REPO + '/main';
var HG_MANIFEST_URL = HG_RAW + '/extension/manifest.json';
var HG_ZIP_URL = HG_RAW + '/Huggy-Modern-UI.zip';
var HG_REPO_URL = 'https://github.com/' + HG_REPO;

// > 0 se a for mais nova que b ("1.2.0" > "1.1.9")
function hgCompare(a, b) {
  var x = String(a).split('.').map(Number), y = String(b).split('.').map(Number);
  for (var i = 0; i < Math.max(x.length, y.length); i++) {
    var d = (x[i] || 0) - (y[i] || 0);
    if (d) return d > 0 ? 1 : -1;
  }
  return 0;
}

// Lê o .zip (métodos 0 e 8) e devolve [{ name, data }]. Recusa caminhos que saiam da pasta.
async function hgUnzip(buf) {
  var u8 = new Uint8Array(buf), dv = new DataView(buf);
  var e = u8.length - 22;
  while (e >= 0 && dv.getUint32(e, true) !== 0x06054b50) e--;
  if (e < 0) throw new Error('Arquivo .zip inválido.');
  var n = dv.getUint16(e + 10, true), p = dv.getUint32(e + 16, true), out = [];
  for (var i = 0; i < n; i++) {
    if (dv.getUint32(p, true) !== 0x02014b50) throw new Error('Arquivo .zip corrompido.');
    var method = dv.getUint16(p + 10, true), csize = dv.getUint32(p + 20, true);
    var nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true);
    var off = dv.getUint32(p + 42, true);
    var name = new TextDecoder().decode(u8.subarray(p + 46, p + 46 + nl));
    p += 46 + nl + xl + cl;
    if (name.endsWith('/')) continue;
    if (/(^|\/)\.\.(\/|$)|^\/|\\|:/.test(name)) throw new Error('Caminho não permitido no pacote: ' + name);
    var start = off + 30 + dv.getUint16(off + 26, true) + dv.getUint16(off + 28, true);
    var raw = u8.subarray(start, start + csize), data;
    if (method === 0) data = raw;
    else if (method === 8) data = new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
    else throw new Error('Compressão não suportada no pacote.');
    out.push({ name: name, data: data });
  }
  return out;
}

// Consulta a versão publicada no GitHub e guarda o resultado (usado pelo aviso no ícone e pelo popup).
async function hgCheck() {
  var r = await fetch(HG_MANIFEST_URL, { cache: 'no-store' });
  if (!r.ok) throw new Error('GitHub respondeu ' + r.status);
  var latest = (await r.json()).version;
  var current = chrome.runtime.getManifest().version;
  var info = { latest: latest, current: current, available: hgCompare(latest, current) > 0, checkedAt: Date.now() };
  await chrome.storage.local.set({ hgUpdate: info });
  await hgBadge(info.available);
  return info;
}

async function hgBadge(on) {
  await chrome.action.setBadgeText({ text: on ? '1' : '' });
  if (on) await chrome.action.setBadgeBackgroundColor({ color: '#e0457b' });
}

if (typeof module !== 'undefined') module.exports = { hgCompare: hgCompare, hgUnzip: hgUnzip };
