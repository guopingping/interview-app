import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = path.join(root, 'data', 'app.sqlite');

fs.rmSync(file, { force: true });
fs.rmSync(`${file}-journal`, { force: true });
fs.rmSync(`${file}-wal`, { force: true });
fs.rmSync(`${file}-shm`, { force: true });

// 再次启动 server 时会自动建表并灌入 seed.sql
console.log('数据库已删除，重新启动后端即可初始化：pnpm server');
