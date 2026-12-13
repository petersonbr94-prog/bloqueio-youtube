// Para bloquear outro canal: acrescentar o nome aqui. Pode escrever normal: simples() iguala as grafias.
// Some dos cartoes, trava a pagina do canal/video e a pesquisa.
var BLOQUEADOS = ['renato garcia', 'renato garsia', 'xinglau', 'xing lau', 'xinglal', 'chinglau', 'shinglau', 'singlau',
  'emilly vick', 'emily vic', 'leozin', 'leosin', 'void x', 'voidgamex', 'katlen', 'katlin', 'ketlin', 'ketlen', 'catlen', 'lajota'];
// Curtas ou comuns demais para esconder pelo texto: travam so a PESQUISA, quando sao uma palavra inteira.
var PESQUISAS = ['void', 'voidx', 'emily', 'emili'];

// Iguala as formas de escrever: acento, espaco, ponto, numero no lugar de letra, h, y, ck e letra repetida.
var TROCAS = { '0': 'o', '1': 'i', '3': 'e', '4': 'a', '5': 's', '7': 't', '@': 'a', '$': 's', 'y': 'i' };
var simples = function (t) {
  try { t = decodeURIComponent(t); } catch (e) {}
  return (t || '').normalize('NFD').toLowerCase().replace(/[013457@$y]/g, function (c) { return TROCAS[c]; })
    .replace(/[^a-z]/g, '').replace(/h/g, '').replace(/ck/g, 'k').replace(/(.)\1+/g, '$1');
};
var RAIZES = BLOQUEADOS.map(simples), SOLTAS = PESQUISAS.map(simples);
var ruim = function (t) { var s = simples(t); return RAIZES.some(function (r) { return s.indexOf(r) >= 0; }); };
var pesquisaRuim = function (q) {
  return ruim(q) || q.split(/[\s+]+/).some(function (w) { return SOLTAS.indexOf(simples(w)) >= 0; });
};

var CARTOES = 'ytd-video-renderer,ytd-rich-item-renderer,ytd-compact-video-renderer,ytd-grid-video-renderer,' +
  'yt-lockup-view-model,ytd-channel-renderer,ytd-playlist-renderer,ytd-reel-item-renderer,' +
  'ytm-shorts-lockup-view-model-v2,ytd-guide-entry-renderer,.ytSuggestionComponentSuggestion,.sbsb_c';
// Quem e o dono da pagina aberta (video, Short ou canal).
var DONO = 'ytd-watch-metadata ytd-channel-name,ytd-watch-metadata h1,ytd-reel-video-renderer[is-active] yt-reel-channel-bar-view-model,' +
  'yt-page-header-view-model h1,yt-shorts-video-title-view-model,ytd-watch-metadata ytd-rich-metadata-renderer,ytd-watch-metadata #description';

var trava = function () { location.replace(chrome.runtime.getURL('bloqueado.html')); };

function confere() {
  var q = new URLSearchParams(location.search).get('search_query') || '';
  if (ruim(location.pathname) || (q && pesquisaRuim(q))) return trava();
  var donos = document.querySelectorAll(DONO);
  for (var i = 0; i < donos.length; i++) {
    if (donos[i].offsetParent && ruim(donos[i].textContent)) return trava();
  }
  document.querySelectorAll(CARTOES).forEach(function (c) {
    var some = ruim(c.textContent) || [].some.call(c.querySelectorAll('a[href],[aria-label]'), function (a) {
      return ruim(a.getAttribute('href')) || ruim(a.getAttribute('aria-label'));
    });
    // O YouTube reaproveita os cartoes: desfazer quando o conteudo muda.
    if (some) { c.style.setProperty('display', 'none', 'important'); c.dataset.bloq = '1'; }
    else if (c.dataset.bloq) { c.style.removeProperty('display'); delete c.dataset.bloq; }
  });
}
// Nomes novos vao em lista.json: a extensao le do disco a cada 10 s, sem precisar recarregar.
function lista() {
  fetch(chrome.runtime.getURL('lista.json')).then(function (r) { return r.json(); }).then(function (l) {
    RAIZES = BLOQUEADOS.concat(l.bloqueados || []).map(simples).filter(Boolean);
    SOLTAS = PESQUISAS.concat(l.pesquisas || []).map(simples);
  }).catch(function () {});
}
lista();
setInterval(lista, 10000);
setInterval(confere, 500);
