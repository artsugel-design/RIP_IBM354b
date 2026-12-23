import { fileURLToPath } from 'node:url';
import express from 'express';
import { subjectsRouter } from './router.js';

const app = express();
app.use((req, res, next) => {
  const started = Date.now();
  res.once('finish', () => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} → ${res.statusCode} (${Date.now() - started} мс)`);
  });
  next();
});
app.use(express.json({limit: '32kb'}));
// Optional narrow development-only CORS setting for Lab 5.
if (process.env.LR5_CORS === '1') {
  app.use((req, res, next) => {
    res.vary('Origin');
    if (req.get('Origin') === 'http://127.0.0.1:8080') {
      res.set('Access-Control-Allow-Origin', 'http://127.0.0.1:8080');
    }
    next();
  });
}
app.use('/api/subjects', subjectsRouter);
const catalogPublic = fileURLToPath(new URL('../public/', import.meta.url));
app.use(express.static(catalogPublic, { dotfiles: 'deny' }));
app.use((_req, res) => res.status(404).json({error: 'Маршрут не найден'}));
app.use((err, req, res, next) => {
  const code = err.status || 500;
  res.status(code).json({error: code === 400 ? 'Некорректный JSON' : code === 413 ? 'Слишком большой запрос' : 'Ошибка сервиса'});
});
const port = process.env.PORT || 3000;
app.listen(port, '127.0.0.1', () => console.log('Каталог МГТУ: http://127.0.0.1:' + port));
