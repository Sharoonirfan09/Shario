// Submit the live sitemap's URLs to IndexNow (Bing, Yandex, Seznam, Naver).
// Usage: node scripts/indexnow.mjs [https://your-domain]
// The key is public by design: it must be served at /<key>.txt (see public/).
const KEY = "d394fa1ee26fdacfd8d229c5f95cb6b0";
const origin = (process.argv[2] || "https://shario.ae").replace(/\/$/, "");
const host = new URL(origin).host;

const xml = await (await fetch(`${origin}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urlList.length) throw new Error("No URLs found in sitemap.xml");

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key: KEY, keyLocation: `${origin}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: submitted ${urlList.length} URLs → HTTP ${res.status}`);
