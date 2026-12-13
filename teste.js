// Confere o que trava e o que passa: node teste.js
const fs = require('fs'), vm = require('vm');
const ler = n => fs.readFileSync(__dirname + '/' + n, 'utf8');
async function trava(path) {
  const u = new URL('https://www.youtube.com' + path); let t = false; const tarefas = [];
  vm.runInNewContext(ler('content.js'), { URLSearchParams, decodeURIComponent,
    location: { pathname: u.pathname, search: u.search, replace() { t = true; } },
    chrome: { runtime: { getURL: x => x } }, fetch: async () => ({ json: async () => JSON.parse(ler('lista.json')) }),
    document: { querySelectorAll: () => [] }, setInterval: f => tarefas.push(f) });
  await new Promise(r => setImmediate(r)); await new Promise(r => setImmediate(r));
  tarefas.forEach(f => f()); return t;
}
const bloq = ['renato garcia', 'R3nato Garcia', 'xinglau', 'x i n g l a u', 'xing-lau', 'Xinglauuu', 'emili vick', 'Emily Vic', 'emilly',
  'leozinho', 'leozin', 'L30ZINN', 'void', 'void x', 'voidx', 'ketlin', 'Kethlen', 'katlenof', 'lajota', 'lajota blox', 'LAJOTAB L0X', 'l4jot4',
  'LajotaMine', 'Nariguinha', 'roblox', 'R0BL0X', 'ro blox', 'robux', 'blox fruits', 'brookhaven', 'minecraft', 'Mine Craft', 'm1necraft', 'maincraft', 'mine', 'mc', 'enaldinho', 'En4ldinho', 'luccas neto', 'rezendeevil', 'sandega', 'o sandega', 'S4ndeg4', 'miraculous', 'M1raculous', 'ladybug', 'cat noir', 'marinette', 'zigao editzz', 'glutão', 'palhaço assassino', 'liga mistério', 'fnaf', 'fede vigevani', 'Fed3 Vigevani', 'luli', 'mikecrack'];
const livre = ['avoid it', 'musica anos 80', 'renato russo', 'renato cariani', 'leonardo', 'receita de bolo', 'louvor gospel', 'emicida', 'mineirinho', 'gta 6', 'hamburger', 'palacio do planalto', 'circo de soleil'];
(async () => {
  const erros = [];
  for (const q of bloq) if (!await trava('/results?search_query=' + encodeURIComponent(q))) erros.push('PASSOU ' + q);
  for (const q of livre) if (await trava('/results?search_query=' + encodeURIComponent(q))) erros.push('TRAVOU ' + q);
  for (const p of ['/', '/watch?v=PMLFCtT2V-k', '/@LastSlowDanceFM', '/@SouPeter']) if (await trava(p)) erros.push('TRAVOU ' + p);
  console.log(erros.length ? erros.join('\n') : 'tudo certo: ' + (bloq.length + livre.length + 4) + ' casos');
})();
