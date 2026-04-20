/**
 * sw.js - Service Worker
 * 让网页可以离线使用，安装到桌面后无网络也能打开
 */

const CACHE_NAME = 'hainan-trip-v2';

// 需要缓存的核心文件（App Shell）
const CORE_FILES = [
  './',
  './index.html',
  './style.css',
  './app-core.js',
  './app-budget.js',
  './app-features.js',
  './ai-advisor.js',
  './lucky-draw.js',
  './data.js',
  './cloud.js',
  './sync.js',
  './manifest.json',
  // Firebase SDK（CDN）
  'https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js',
  'https://www.gstatic.com/firebasejs/9.22.0/firebase-database-compat.js',
];

// ---- 安装：缓存核心文件 ----
self.addEventListener('install', (event) => {
  console.log('[SW] 安装中...');
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      // 逐个缓存，某个失败不影响其他
      return Promise.allSettled(
        CORE_FILES.map(url =>
          cache.add(url).catch(err => console.warn('[SW] 缓存失败:', url, err.message))
        )
      );
    }).then(() => {
      console.log('[SW] 安装完成，核心文件已缓存');
      return self.skipWaiting();
    })
  );
});

// ---- 激活：清理旧缓存 ----
self.addEventListener('activate', (event) => {
  console.log('[SW] 激活中...');
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => {
            console.log('[SW] 删除旧缓存:', key);
            return caches.delete(key);
          })
      )
    ).then(() => self.clients.claim())
  );
});

// ---- 请求拦截：网络优先，离线降级缓存 ----
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Firebase 请求：只走网络，不缓存（实时数据）
  if (url.hostname.includes('firebasedatabase.app') ||
      url.hostname.includes('firebase.google.com')) {
    return; // 不拦截，直接走网络
  }

  // 其他请求：网络优先，失败时返回缓存
  event.respondWith(
    fetch(request)
      .then((response) => {
        // 成功时顺手更新缓存（仅 GET 请求）
        if (request.method === 'GET' && response.status === 200) {
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, responseClone));
        }
        return response;
      })
      .catch(() => {
        // 网络失败，返回缓存版本
        return caches.match(request).then(cached => {
          if (cached) return cached;
          // 如果连缓存也没有（非核心资源），返回离线提示
          if (request.headers.get('accept') && request.headers.get('accept').includes('text/html')) {
            return caches.match('./index.html');
          }
        });
      })
  );
});
