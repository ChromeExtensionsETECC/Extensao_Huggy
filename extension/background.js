// Verifica periodicamente se há versão nova no GitHub e avisa com um selo no ícone da extensão.
importScripts('update-core.js');

function agendar() { chrome.alarms.create('hg-check', { periodInMinutes: 360, delayInMinutes: 1 }); }
function verificar() { hgCheck().catch(function () { /* sem internet ou GitHub fora: tenta no próximo ciclo */ }); }

chrome.runtime.onInstalled.addListener(function () { agendar(); verificar(); });
chrome.runtime.onStartup.addListener(function () { agendar(); verificar(); });
chrome.alarms.onAlarm.addListener(function (a) { if (a.name === 'hg-check') verificar(); });
