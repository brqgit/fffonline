const fs = require('node:fs');
const path = require('node:path');

function mountLiveReload(app, server, root, enabled) {
  const clients = new Set();
  let timer;

  app.get('/__live_reload', (req, res) => {
    if (!enabled) return res.status(204).end();

    res.set({
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
    });
    res.flushHeaders();
    res.write('retry: 400\n\n');
    clients.add(res);
    res.on('close', () => clients.delete(res));
  });

  if (!enabled) return;

  const watchers = [];
  function queueReload() {
    clearTimeout(timer);
    timer = setTimeout(() => {
      for (const client of clients) client.write('data: reload\n\n');
    }, 90);
  }

  for (const target of ['public', 'server.js']) {
    try {
      const watcher = fs.watch(path.join(root, target), { recursive: target === 'public' }, queueReload);
      watcher.on('error', (error) => {
        watcher.close();
        console.warn(`Live reload could not watch ${target}: ${error.message}`);
      });
      watchers.push(watcher);
    } catch (error) {
      console.warn(`Live reload could not watch ${target}: ${error.message}`);
    }
  }

  server.once('close', () => {
    clearTimeout(timer);
    for (const watcher of watchers) watcher.close();
  });
}

module.exports = { mountLiveReload };
