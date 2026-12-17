import type { ComponentType } from 'react';
import Intro from './pages/Intro';
import CardsDemo from './pages/CardsDemo';
import TableDemo from './pages/TableDemo';
import StyleDemo from './pages/StyleDemo';
import Tickets from './pages/Tickets';
import Coding from './components/Coding';

export interface PageNode {
  type: 'page';
  key: string;
  name: string;
  component: ComponentType;
}

export interface FolderNode {
  type: 'folder';
  name: string;
  children: CatalogNode[];
}

export type CatalogNode = PageNode | FolderNode;

/** 左侧目录树：新增页面时在这里登记一条即可 */
export const catalog: CatalogNode[] = [
  { type: 'page', key: 'intro', name: '介绍', component: Intro },
  {
    type: 'folder',
    name: '页面示例',
    children: [
      { type: 'page', key: 'cards', name: '卡片展示', component: CardsDemo },
      { type: 'page', key: 'table', name: '表格展示', component: TableDemo },
      { type: 'page', key: 'style', name: '样式说明', component: StyleDemo },
    ],
  },
  {
    type: 'folder',
    name: '业务页面',
    children: [{ type: 'page', key: 'tickets', name: '工单看板', component: Tickets }],
  },
  {
    type: 'folder',
    name: '组件示例',
    children: [{ type: 'page', key: 'coding', name: '现场写代码', component: Coding }],
  },
];

export const DEFAULT_PAGE_KEY = 'intro';

export function findPage(nodes: CatalogNode[], key: string): PageNode | undefined {
  for (const node of nodes) {
    if (node.type === 'page') {
      if (node.key === key) return node;
    } else {
      const found = findPage(node.children, key);
      if (found) return found;
    }
  }
  return undefined;
}
