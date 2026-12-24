// Hands a stream from the page to the browser as a normal download. Stores nothing.
const jobs = new Map();
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('message', e => {
  const { id, name, stream } = e.data || {};
  if (stream) { jobs.set(id, { name, stream, port: e.ports[0] }); e.ports[0].postMessage('ready'); }
});
self.addEventListener('fetch', e => {
  const id = new URL(e.request.url).pathname.match(/\/dl\/([\w-]+)$/)?.[1];
  const job = id && jobs.get(id);
  if (!job) return;
  jobs.delete(id);
  job.port.postMessage('started');
  e.respondWith(new Response(job.stream, { headers: {
    'Content-Type': 'application/zip',
    'Content-Disposition': "attachment; filename*=UTF-8''" + encodeURIComponent(job.name).replace(/['()*]/g, c => '%' + c.charCodeAt(0).toString(16)),
    'X-Content-Type-Options': 'nosniff'
  } }));
});
