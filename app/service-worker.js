// service-worker.js — gerado pelo Mini SK em 02/12/2026, 14:35:00
// Não precisa mexer: ele guarda sozinho o que o app usa.
const PREFIXO = 'sk-sk-juridico-html-';
const CACHE = PREFIXO + 'mx6eow1i';
// Lista feita automaticamente (para funcionar sem internet logo após instalar)
const GUARDAR = [
  "./",
  "./css/app.css",
  "./favicon.ico",
  "./ferramentas/ai-studio/ferramentas/banco-neon.html",
  "./ferramentas/ai-studio/ferramentas/chat-rapido.html",
  "./ferramentas/ai-studio/ferramentas/desmontador-backup.html",
  "./ferramentas/ai-studio/ferramentas/dividir-juntar.html",
  "./ferramentas/ai-studio/ferramentas/gerenciador-chaves.html",
  "./ferramentas/ai-studio/ferramentas/imagem.html",
  "./ferramentas/ai-studio/ferramentas/leitor-backup.html",
  "./ferramentas/ai-studio/ferramentas/markdown.html",
  "./ferramentas/ai-studio/ferramentas/navegador-sk/css/estilo.css",
  "./ferramentas/ai-studio/ferramentas/navegador-sk/icones/icone.svg",
  "./ferramentas/ai-studio/ferramentas/navegador-sk/index.html",
  "./ferramentas/ai-studio/ferramentas/navegador-sk/js/00-base.js",
  "./ferramentas/ai-studio/ferramentas/navegador-sk/js/10-busca.js",
  "./ferramentas/ai-studio/ferramentas/navegador-sk/js/20-traducao.js",
  "./ferramentas/ai-studio/ferramentas/navegador-sk/js/30-leitura.js",
  "./ferramentas/ai-studio/ferramentas/navegador-sk/js/40-pagina.js",
  "./ferramentas/ai-studio/ferramentas/navegador-sk/js/50-guardar.js",
  "./ferramentas/ai-studio/ferramentas/navegador-sk/js/90-inicio.js",
  "./ferramentas/ai-studio/ferramentas/navegador-sk/LEIA-ME.md",
  "./ferramentas/ai-studio/ferramentas/navegador-sk/manifest.json",
  "./ferramentas/ai-studio/ferramentas/navegador-sk/sw.js",
  "./ferramentas/ai-studio/icons/icon-192.png",
  "./ferramentas/ai-studio/icons/icon-512.png",
  "./ferramentas/ai-studio/index.html",
  "./ferramentas/ai-studio/js/lib/guia-maikon.js",
  "./ferramentas/ai-studio/js/pc-acoes.js",
  "./ferramentas/ai-studio/js/pc-extras.js",
  "./ferramentas/ai-studio/js/regras-resumo.js",
  "./ferramentas/ai-studio/kits/juntar.py",
  "./ferramentas/ai-studio/kits/organizar.py",
  "./ferramentas/ai-studio/kits/servir.py",
  "./ferramentas/ai-studio/kits/verificar.bat",
  "./ferramentas/ai-studio/kits/verificar.sh",
  "./ferramentas/ai-studio/kits/voz-francisco.py",
  "./ferramentas/ai-studio/lib/jszip.min.js",
  "./ferramentas/ai-studio/lib/segredos.js",
  "./ferramentas/banco-neon.html",
  "./ferramentas/calculadora-sentenca.html",
  "./ferramentas/colador.html",
  "./ferramentas/comunicacoes.html",
  "./ferramentas/conversor-indices.html",
  "./ferramentas/datajud.html",
  "./ferramentas/extrator-regras.html",
  "./ferramentas/extrator.html",
  "./ferramentas/gerenciador-chaves.html",
  "./ferramentas/juntador.html",
  "./ferramentas/lib/jszip.min.js",
  "./ferramentas/limpador.html",
  "./ferramentas/montador-simples.html",
  "./ferramentas/montador.html",
  "./ferramentas/organizador.html",
  "./ferramentas/perito.html",
  "./ferramentas/testar-ia.html",
  "./ferramentas/transcrever.html",
  "./ferramentas/verificador-citacoes.html",
  "./ferramentas/versao-netlify.html",
  "./icons/apple-touch-icon.png",
  "./icons/icon-16.png",
  "./icons/icon-32.png",
  "./icons/icon-48.png",
  "./icons/icon-72.png",
  "./icons/icon-96.png",
  "./icons/icon-128.png",
  "./icons/icon-144.png",
  "./icons/icon-152.png",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-384.png",
  "./icons/icon-512.png",
  "./icons/icon.svg",
  "./icons/maskable-192.png",
  "./icons/maskable-512.png",
  "./icons/maskable.svg",
  "./index.html",
  "./js/00-core.js",
  "./js/10-ia.js",
  "./js/12-online.js",
  "./js/12-voz.js",
  "./js/13-nuvem.js",
  "./js/14-entrada.js",
  "./js/15-importar.js",
  "./js/16-internet.js",
  "./js/17-banco.js",
  "./js/18-texto.js",
  "./js/20-processar.js",
  "./js/21-motor.js",
  "./js/22-drive.js",
  "./js/25-regras.js",
  "./js/30-editor.js",
  "./js/35-docx.js",
  "./js/40-conversa.js",
  "./js/45-clientes.js",
  "./js/50-documentos.js",
  "./js/55-biblioteca.js",
  "./js/56-restaurar.js",
  "./js/60-codigos.js",
  "./js/70-ferramentas.js",
  "./js/80-config.js",
  "./js/99-app.js",
  "./js/conta-neon-embutida.js",
  "./js/janela-pc.js",
  "./js/lib/conta-neon.js",
  "./js/lib/nuvem-neon.js",
  "./js/lib/playground-replit.js",
  "./js/lib/reconhecer.js",
  "./js/lib/segredos.js",
  "./js/nuvem-embutida.js",
  "./js/tema.js",
  "./kits/voz-francisco.py",
  "./LEIA-ME.md",
  "./lib/jszip-LICENSE.md",
  "./lib/jszip.min.js",
  "./manifest.json",
  "./netlify.toml",
  "./netlify/functions/datajud.js",
  "./ollama/arrumar-tudo-pc.bat",
  "./ollama/arrumar-tudo-termux.sh",
  "./ollama/consertar-ollama-pc.bat",
  "./ollama/consertar-ollama-termux.sh",
  "./ollama/faxina-pc.bat",
  "./ollama/faxina-termux.sh",
  "./per1.png",
  "./README.md",
  "./sw.js"
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(GUARDAR.map((u) => c.add(u).catch(() => null)))));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith(PREFIXO) && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Primeiro a internet (sempre a versão nova); sem internet, a cópia guardada.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then((res) => {
      if (res.ok) { const copia = res.clone(); caches.open(CACHE).then((c) => c.put(req, copia)); }
      // Igual ao Workbox da Replit: página que não existe (rota do app) abre o index
      if (res.status === 404 && req.mode === 'navigate') return caches.match('./').then((r) => r || fetch('./'));
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || (req.mode === 'navigate' ? caches.match('./') : undefined)))
  );
});
