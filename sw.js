/* Generated as sw.js by tools/pwa_build.py. Cache names include this site's exact scope. */
"use strict";

const scope = new URL(self.registration.scope);
const scopePrefix = "mma-portfolio:" + encodeURIComponent(scope.pathname) + ":";
const release = scopePrefix + "3cad2dd0785fadc3:";
const shellCache = release + "shell";
const pageCache = release + "pages";
const assetCache = release + "assets";
const activeCaches = new Set([shellCache, pageCache, assetCache]);
const shellFiles = ["index.html","site.webmanifest","assets/site.css?v=850e5aa1581a","assets/motion.css?v=1c3069fa6ae1","assets/profile.css?v=accb627a955d","assets/css/contact.css?v=66f71bdd3528","assets/css/preferences.css?v=cf05b26e1aa5","assets/site.js?v=8970fc6d3244","assets/motion.js?v=3df44ff9cb4b","assets/js/pwa.js?v=a72df71ebc02","assets/js/preferences.js?v=49bbfde25daf","assets/js/contact.js?v=1b91f3cc34e7","assets/brand/emblem-small.webp","assets/brand/favicon.svg","assets/diagrams/haul-truck.svg"];
const shellKeys = new Set(shellFiles.map(path => new URL(path, scope).href));
const smallAssets = new Set(["site.webmanifest","assets/brand/android-chrome-192x192.png","assets/brand/android-chrome-512x512.png","assets/brand/android-maskable-512.png","assets/brand/apple-touch-icon.png","assets/brand/emblem-small.webp","assets/brand/favicon-16x16.png","assets/brand/favicon-32x32.png","assets/brand/favicon-48x48.png","assets/brand/favicon.ico","assets/brand/favicon.svg","assets/brand/social-card.jpg","assets/css/contact.css","assets/css/preferences.css","assets/css/project-notes.css","assets/css/research.css","assets/css/thesis.css","assets/diagrams/haul-truck.svg","assets/js/contact.js","assets/js/preferences.js","assets/js/pwa.js","assets/js/thesis.js","assets/media/ball-control-1120.webp","assets/media/ball-control-360.webp","assets/media/ball-control-720.webp","assets/media/beam-1440.webp","assets/media/beam-480.webp","assets/media/beam-960.webp","assets/media/carla-1280.avif","assets/media/carla-1280.webp","assets/media/carla-1920.avif","assets/media/carla-480.avif","assets/media/carla-480.webp","assets/media/carla-800.avif","assets/media/carla-800.webp","assets/media/clothing-1200.webp","assets/media/clothing-400.webp","assets/media/clothing-800.webp","assets/media/field-robot-1280.avif","assets/media/field-robot-1280.webp","assets/media/field-robot-1680.avif","assets/media/field-robot-1680.webp","assets/media/field-robot-480.avif","assets/media/field-robot-480.webp","assets/media/field-robot-800.avif","assets/media/field-robot-800.webp","assets/media/hazard-prototype-360.webp","assets/media/hazard-prototype-606.webp","assets/media/hospital-interface-1120.webp","assets/media/hospital-interface-360.webp","assets/media/hospital-interface-720.webp","assets/media/hospital-robot-1120.webp","assets/media/hospital-robot-360.webp","assets/media/hospital-robot-720.webp","assets/media/kntu-144.webp","assets/media/kntu-200.webp","assets/media/kntu-72.webp","assets/media/liver-1010.webp","assets/media/liver-480.webp","assets/media/liver-760.webp","assets/media/nasir-144.webp","assets/media/nasir-225.webp","assets/media/nasir-72.webp","assets/media/pardis-192.webp","assets/media/pardis-384.webp","assets/media/pardis-96.webp","assets/media/pendulum-360.webp","assets/media/pendulum-691.webp","assets/media/portrait-200.avif","assets/media/portrait-200.webp","assets/media/portrait-400.avif","assets/media/portrait-400.webp","assets/media/portrait-680.avif","assets/media/portrait-680.webp","assets/media/portrait-900.avif","assets/media/portrait-900.webp","assets/media/steering-400.webp","assets/media/steering-800.webp","assets/media/tic-tac-toe-320.webp","assets/media/tic-tac-toe-447.webp","assets/media/traffic-counter-1277.webp","assets/media/traffic-counter-480.webp","assets/media/traffic-counter-800.webp","assets/media/truss-400.webp","assets/media/truss-715.webp","assets/motion.css","assets/motion.js","assets/profile.css","assets/research/confusion-thumb.webp","assets/research/confusion.webp","assets/research/cover-320.webp","assets/research/cover-720.webp","assets/research/telemetry-thumb.webp","assets/research/telemetry.webp","assets/research/training-thumb.webp","assets/research/training.webp","assets/research/weather-thumb.webp","assets/research/weather.webp","assets/site.css","assets/site.js"]);
const projectSlugs = new Set(["agricultural-robot","ball-position","beam-analysis","carla","dump-truck-prototype","fashion-mnist","hospital-robot","inverted-pendulum","liver-classification","steering-angle","tic-tac-toe","traffic-counter","truss-analysis"]);
const offlineCopy = {"en":["This page is unavailable offline","You can still read pages saved during earlier visits. Reconnect to open this page.","Try again","Portfolio home","Portfolio home in English"],"fa":["این صفحه در حالت آفلاین در دسترس نیست","صفحه‌هایی که در بازدیدهای قبلی ذخیره شده‌اند هنوز قابل مطالعه‌اند. برای باز کردن این صفحه دوباره به اینترنت وصل شو.","تلاش دوباره","صفحهٔ اصلی","صفحهٔ اصلی به انگلیسی"],"ar":["هذه الصفحة غير متاحة دون اتصال","يمكنك قراءة الصفحات المحفوظة من زيارات سابقة. اتصل بالإنترنت لفتح هذه الصفحة.","إعادة المحاولة","الصفحة الرئيسية","الصفحة الرئيسية بالإنجليزية"],"fr":["Cette page est indisponible hors ligne","Vous pouvez lire les pages enregistrées lors de visites précédentes. Reconnectez-vous pour ouvrir cette page.","Réessayer","Accueil du portfolio","Accueil en anglais"],"de":["Diese Seite ist offline nicht verfügbar","Seiten, die bei früheren Besuchen gespeichert wurden, lassen sich weiterhin lesen. Stellen Sie eine Internetverbindung her, um diese Seite zu öffnen.","Erneut versuchen","Zur Startseite","Zur englischen Startseite"],"it":["Questa pagina non è disponibile offline","Puoi leggere le pagine salvate durante le visite precedenti. Riconnettiti per aprire questa pagina.","Riprova","Home del portfolio","Home in inglese"],"es":["Esta página no está disponible sin conexión","Puedes leer las páginas guardadas en visitas anteriores. Vuelve a conectarte para abrir esta página.","Volver a intentar","Inicio del portafolio","Inicio en inglés"],"ru":["Эта страница недоступна без интернета","Вы можете читать страницы, сохранённые во время предыдущих посещений. Подключитесь к интернету, чтобы открыть эту страницу.","Повторить","На главную","На главную на английском"],"zh":["离线时无法打开此页","你仍然可以阅读之前访问时保存的页面。请连接网络后再打开此页。","重试","作品集首页","英文首页"],"ja":["このページはオフラインでは表示できません","以前の訪問時に保存されたページは引き続き読めます。このページを開くにはインターネットに接続してください。","再試行","ホームに戻る","英語版のホーム"]};
const pageLimit = 32;
const assetLimit = 48;

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(shellCache);
    const urls = shellFiles.map(path => new Request(new URL(path, scope), {cache: "no-cache"}));
    await cache.addAll(urls);
  })());
  // A new worker can wait for open tabs; replacing their assets mid-session is unnecessary.
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const old = (await caches.keys()).filter(name => name.startsWith(scopePrefix) && !activeCaches.has(name));
    await Promise.all(old.map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

function inScope(url) {
  return url.origin === scope.origin && url.pathname.startsWith(scope.pathname);
}

function localeFor(url) {
  const first = url.pathname.slice(scope.pathname.length).split("/")[0];
  return Object.hasOwn(offlineCopy, first) && first !== "en" ? first : "en";
}

// Directory URLs, index.html, language choices and topic filters share the same static HTML.
function pageKey(url) {
  const locale = localeFor(url);
  const prefix = locale === "en" ? "" : locale + "/";
  let path = url.pathname.slice(scope.pathname.length + prefix.length);
  if (path === "index.html" || path.endsWith("/index.html")) path = path.slice(0, -"index.html".length);
  if (path && !path.endsWith("/")) path += "/";
  if (path !== "" && path !== "projects/") {
    const match = /^projects\/([^/]+)\/$/.exec(path);
    if (!match || !projectSlugs.has(match[1])) return null;
  }
  return new URL(prefix + path + "index.html", scope).href;
}

function canStore(response, isPage) {
  if (response.status !== 200 || response.type === "opaque" || response.type === "opaqueredirect") return false;
  if (response.url && !inScope(new URL(response.url))) return false;
  if (disallowsStorage(response)) return false;
  if ((response.headers.get("vary") || "").split(",").some(v => v.trim() === "*")) return false;
  const html = /^text\/html(?:;|$)/i.test(response.headers.get("content-type") || "");
  return isPage === html;
}

function disallowsStorage(response) {
  return /\b(?:no-store|private)\b/i.test(response.headers.get("cache-control") || "");
}

async function remember(name, key, response, limit) {
  const cache = await caches.open(name);
  await cache.put(key, response);
  const keys = await cache.keys();
  await Promise.all(keys.slice(0, Math.max(0, keys.length - limit)).map(old => cache.delete(old)));
}

async function stored(name, key) {
  if (!key) return;
  try {
    return await caches.match(key, {cacheName: name}) || await caches.match(key, {cacheName: shellCache});
  } catch {
    // A storage eviction or restrictive browsing mode can remove cached copies.
  }
}

async function offlinePage(url) {
  const locale = localeFor(url);
  const [title, text, retry, home, englishHome] = offlineCopy[locale];
  const localHome = new URL((locale === "en" ? "" : locale + "/") + "index.html", scope);
  const localAvailable = await stored(pageCache, localHome.href);
  const target = localAvailable ? localHome : new URL("index.html", scope);
  let homeLink = "";
  if (localAvailable || await stored(pageCache, target.href)) {
    target.searchParams.set("lang", localAvailable ? locale : "en");
    homeLink = '<a href="' + target.href + '">' + (localAvailable ? home : englishHome) + '</a>';
  }
  const lang = locale === "zh" ? "zh-Hans" : locale;
  const dir = ["ar", "fa"].includes(locale) ? "rtl" : "ltr";
  const body = `<!doctype html><html lang="${lang}" dir="${dir}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<meta name="color-scheme" content="light dark"><title>${title} · Mohammad Maleki Abyaneh</title>
<script>try{const t=localStorage.getItem('mohammad-maleki-portfolio:theme');if(t==='dark'||t==='light')document.documentElement.style.colorScheme=t}catch{}</script>
<style>:root{color-scheme:light dark}*{box-sizing:border-box}body{margin:0;font:1.08rem/1.65 system-ui,sans-serif;color:CanvasText;background:Canvas;min-height:100svh;display:grid;align-items:center}main{width:min(34rem,100%);margin:auto;padding:2rem;overflow-wrap:anywhere}img{height:3rem;width:3rem}h1{font:500 clamp(2rem,7vw,3rem)/1.14 Georgia,serif;margin:.7em 0 .35em}p{margin:0 0 1.5em}nav{display:flex;gap:.5rem 1.2rem;flex-wrap:wrap}a{display:inline-flex;min-height:44px;align-items:center;color:LinkText;text-underline-offset:.22em}a:focus-visible{outline:3px solid Highlight;outline-offset:3px}@media(forced-colors:none){a{color:light-dark(#165d61,#85d7c3)}}</style>
</head><body><main><img src="${new URL("assets/brand/favicon.svg", scope).href}" width="48" height="48" alt=""><h1>${title}</h1><p>${text}</p><nav><a href="">${retry}</a>${homeLink}</nav></main></body></html>`;
  return new Response(body, {status: 503, headers: {"content-type": "text/html; charset=utf-8", "cache-control": "no-store"}});
}

async function resultFor(request, url, isPage, key) {
  const name = isPage ? pageCache : assetCache;
  try {
    // HTML revalidates on every visit. Assets retain normal browser/CDN HTTP caching.
    const response = isPage ? await fetch(request, {cache: "no-cache"}) : await fetch(request);
    let saving;
    if (key && canStore(response, isPage)) {
      const copy = response.clone();
      saving = shellKeys.has(key) ? caches.open(shellCache).then(cache => cache.put(key, copy))
                                 : remember(name, key, copy, isPage ? pageLimit : assetLimit);
    } else if (key && (response.status === 404 || response.status === 410 || disallowsStorage(response))) {
      saving = Promise.all([name, shellCache].map(async id => (await caches.open(id)).delete(key)));
    }
    return {response, saving};
  } catch {
    if (isPage && key && !url.pathname.endsWith("/") && !url.pathname.endsWith("/index.html")) {
      const directory = new URL(url.href);
      directory.pathname += "/";
      return {response: Response.redirect(directory.href, 302)};
    }
    const cached = await stored(name, key);
    if (cached) return {response: cached};
    return {response: isPage ? await offlinePage(url) : Response.error()};
  }
}

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || request.headers.has("range") || request.cache === "no-store") return;
  if (request.cache === "only-if-cached" && request.mode !== "same-origin") return;
  const url = new URL(request.url);
  if (!inScope(url)) return;
  const path = url.pathname.slice(scope.pathname.length);
  const navigation = request.mode === "navigate";
  const isPage = navigation && (/(?:^|\/)[^/.]*$/.test(path) || path.endsWith(".html"));
  const asset = smallAssets.has(path) && [...url.searchParams.keys()].every(key => key === "v");
  if (!isPage && !asset) return; // Includes PDFs, videos, range requests and external resources.
  const key = isPage ? pageKey(url) : url.href;
  const job = resultFor(request, url, isPage, key);
  event.respondWith(job.then(result => result.response));
  event.waitUntil(job.then(result => result.saving).catch(() => {}));
});

self.addEventListener("message", event => {
  if (event.data?.type !== "remember-first-page" || event.source?.type !== "window") return;
  const url = new URL(event.source.url);
  if (!inScope(url)) return;
  const key = pageKey(url);
  if (!key) return;
  // The first navigation happened before registration; reuse its normal HTTP cache entry.
  event.waitUntil((async () => {
    if (await stored(pageCache, key)) return;
    const response = await fetch(url.href);
    if (canStore(response, true)) await remember(pageCache, key, response, pageLimit);
  })().catch(() => {}));
});
