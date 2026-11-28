/* 圣诞树离线缓存：首屏加载后断网也能打开 */
const CACHE = 'grand-tree-v17-6-5-r1';

const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './vendor/three/build/three.module.js',
  './vendor/three/examples/jsm/environments/RoomEnvironment.js',
  './vendor/three/examples/jsm/postprocessing/EffectComposer.js',
  './vendor/three/examples/jsm/postprocessing/RenderPass.js',
  './vendor/three/examples/jsm/postprocessing/UnrealBloomPass.js',
  './vendor/three/examples/jsm/postprocessing/ShaderPass.js',
  './vendor/three/examples/jsm/postprocessing/MaskPass.js',
  './vendor/three/examples/jsm/postprocessing/Pass.js',
  './vendor/three/examples/jsm/shaders/CopyShader.js',
  './vendor/three/examples/jsm/shaders/LuminosityHighPassShader.js',
  './vendor/mediapipe/tasks-vision/tasks-vision.mjs',
  './vendor/mediapipe/tasks-vision/wasm/vision_wasm_internal.js',
  './vendor/mediapipe/tasks-vision/wasm/vision_wasm_internal.wasm',
  './vendor/mediapipe/tasks-vision/wasm/vision_wasm_nosimd_internal.js',
  './vendor/mediapipe/tasks-vision/wasm/vision_wasm_nosimd_internal.wasm',
  './vendor/mediapipe/models/hand_landmarker.task'
];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // 逐个加入，单个失败不拖垮整个安装
    await Promise.all(ASSETS.map(async (u) => {
      try { await cache.add(new Request(u, { cache: 'reload' })); }
      catch (err) { console.warn('[sw] 缓存失败', u, err); }
    }));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;   // 外部依赖一律不接管

  e.respondWith((async () => {
    const cached = await caches.match(req, { ignoreSearch: true });
    if (cached) return cached;
    try {
      const res = await fetch(req);
      if (res && res.ok && res.type === 'basic') {
        const cache = await caches.open(CACHE);
        cache.put(req, res.clone());
      }
      return res;
    } catch (err) {
      return cached || Response.error();
    }
  })());
});
