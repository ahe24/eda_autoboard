import 'dotenv/config';
import express from 'express';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 8400;
const HOST = process.env.HOST || '0.0.0.0';

app.use(express.static(__dirname));

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', name: 'BoardSafeX', port: PORT });
});

app.listen(PORT, HOST, () => {
  console.log(`[BoardSafeX] Server running at http://${HOST}:${PORT}`);
});
