# Interview App

标准 Vite + React 19 + TypeScript + Tailwind CSS v4 项目，附带一个本地 Express + SQLite 接口层。
改代码 → 浏览器自动热更新看效果，跟普通项目一样。

## 启动

```bash
pnpm install

# 方式一：一个终端跑前端 + 后端（推荐）
pnpm dev:full          # → http://localhost:5180

# 方式二：两个终端分开跑
pnpm dev               # 前端  http://localhost:5180
pnpm server            # 后端  http://127.0.0.1:3001
```

浏览器打开 <http://localhost:5180>。

## 新建文件、写代码、看效果

1. 在 `src/` 下新建文件（例如 `src/components/Card.tsx`）。
2. 在 `src/catalog.ts` 的 `catalog` 数组里登记它。
3. 保存，浏览器自动热更新，左侧目录和右侧展示会同步更新。

- 页面和组件都用 Tailwind 工具类写样式，`@import "tailwindcss"` 已在 `src/index.css` 里配好。
- 页面已经接好 `/api/*`，Vite 把请求代理到本地 Express（端口 3001），不需要配 CORS。

## 目录

```
interview-app/
├── index.html
├── vite.config.ts          # Vite + React + Tailwind 插件，/api 代理
├── src/
│   ├── main.tsx
│   ├── App.tsx             # 布局骨架：顶栏 + 左侧目录 + 右侧内容
│   ├── catalog.ts          # 左侧目录树数据（新增页面在这里登记）
│   ├── components/
│   │   ├── Coding.tsx      # 现场写代码示例
│   │   └── Sidebar.tsx     # 目录树（折叠/展开/选中高亮）
│   ├── pages/
│   │   ├── Intro.tsx       # 默认页：简单介绍
│   │   ├── CardsDemo.tsx   # 卡片展示
│   │   ├── TableDemo.tsx   # 表格展示
│   │   ├── StyleDemo.tsx   # 样式说明
│   │   └── Tickets.tsx     # 工单看板（搜索/筛选/分页/状态流转）
│   ├── types.ts
│   └── index.css           # @import "tailwindcss"
├── server/
│   └── index.js            # Express + node:sqlite 接口
├── db/
│   ├── schema.sql
│   └── seed.sql
└── scripts/reset-db.js     # pnpm db:reset 后重启后端即重建
```

## 接口

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| GET | `/api/tickets?status=&q=&page=&size=` | 列表，返回 `{ rows, total }` |
| POST | `/api/tickets` | 新建 `{ title, detail?, priority? }` |
| PATCH | `/api/tickets/:id/status` | 状态流转 open → processing → closed → open |
| GET | `/api/stats` | 各状态数量 + 高优先级未关闭数 |

## 其他命令

```bash
pnpm build       # 生产构建（tsc + vite build）
pnpm preview     # 预览构建产物
pnpm typecheck   # 只做类型检查
pnpm db:reset    # 删除本地 sqlite，下次启动后端自动重建
```
