// diagnóstico: o que cada base responde
const alvos = [
  'https://mix-filmes.pages.dev/', 'https://mix-filmes.pages.dev/indice.txt', 'https://mix-filmes.pages.dev/filmes-A.txt',
  'https://mix-canais.pages.dev/', 'https://mix-canais.pages.dev/indice.txt', 'https://mix-canais.pages.dev/catalogo.txt',
  'https://filmes-saimo.pages.dev/indice.txt', 'https://canais-saimo.pages.dev/catalogo.txt'
];
const UAS = { 'cz-fire': 'Mozilla/5.0 (cz-fire)', chrome: 'Mozilla/5.0 (Linux; Android 11; SM-T505) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36', okhttp: 'okhttp/4.12.0' };
for (const u of alvos) for (const [n, ua] of Object.entries(UAS)) {
  try {
    const r = await fetch(u, { headers: { 'User-Agent': ua }, redirect: 'manual' });
    const t = await r.text();
    console.log(`[${r.status}] ${n.padEnd(8)} ${u}  ${r.headers.get('content-type') || ''}  loc=${r.headers.get('location') || ''}  len=${t.length}\n    ${JSON.stringify(t.slice(0, 220))}`);
  } catch (e) { console.log(`[ERRO] ${n} ${u} ${e.message} ${e.cause ? e.cause.code || e.cause.message : ''}`); }
}
