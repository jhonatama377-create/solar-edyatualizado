// Define um nome e versão para o cache. Mudar a versão limpará o cache antigo.
const CACHE_NAME = 'solar-edy-cache-v1';
const SUPABASE_URL = 'https://iehheavzhergoehruhmr.supabase.co';

// Lista de arquivos essenciais para o funcionamento offline do app (o "App Shell").
const urlsToCache = [
  '/',
  '/index.html',
  'https://cdn.tailwindcss.com',
  'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/FileSaver.js/2.0.0/FileSaver.min.js'
];

// Evento 'install': é acionado quando o Service Worker é registrado pela primeira vez.
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('Cache aberto');
      return cache.addAll(urlsToCache);
    })
  );
});

// Evento 'activate': limpa caches antigos.
self.addEventListener('activate', (event) => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Evento 'fetch': intercepta as requisições de rede.
self.addEventListener('fetch', (event) => {
  // Se a requisição for para a API do Supabase, ignore o cache e vá direto para a rede.
  if (event.request.url.startsWith(SUPABASE_URL)) {
    event.respondWith(fetch(event.request));
    return;
  }

  // Para todas as outras requisições (arquivos do app), use a estratégia "cache-first".
  event.respondWith(
    caches.match(event.request).then((response) => {
      // Se estiver no cache, retorna do cache.
      if (response) {
        return response;
      }

      // Se não, busca na rede, e guarda uma cópia no cache para a próxima vez.
      return fetch(event.request).then((response) => {
        if (!response || response.status !== 200 || response.type !== 'basic') {
          return response;
        }

        const responseToCache = response.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseToCache);
        });

        return response;
      });
    })
  );
});
