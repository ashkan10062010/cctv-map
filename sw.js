/* دفتر دوربین محله — v0.2
 * نسخهٔ ۰٫۱ یک سرویس‌ورکر «اول-کش» ثبت کرده بود که index.html قدیمی را برای همیشه نگه می‌داشت.
 * این فایل فقط یک «کلید خاموش‌کننده» است: کش را پاک می‌کند، خودش را حذف می‌کند و صفحه را تازه می‌کند.
 * نسخهٔ ۰٫۲ دیگر سرویس‌ورکری ثبت نمی‌کند. این فایل را می‌توانید چند هفته بعد از انتشار پاک کنید. */
self.addEventListener("install", () => { self.skipWaiting(); });

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.map(k => caches.delete(k)));
    } catch (e) {}
    try { await self.registration.unregister(); } catch (e) {}
    try {
      const clients = await self.clients.matchAll({ type: "window" });
      clients.forEach(c => { try { c.navigate(c.url); } catch (e) {} });
    } catch (e) {}
  })());
});
