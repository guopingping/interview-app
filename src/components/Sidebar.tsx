import { useState } from 'react';
import type { CatalogNode } from '../catalog';
import { catalog } from '../catalog';

interface SidebarProps {
  activeKey: string;
  onSelect: (key: string) => void;
}

export default function Sidebar({ activeKey, onSelect }: SidebarProps) {
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());

  const toggle = (name: string) => {
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  };

  const renderNodes = (nodes: CatalogNode[]) => (
    <ul className="space-y-0.5">
      {nodes.map((node) => {
        if (node.type === 'folder') {
          const isCollapsed = collapsed.has(node.name);
          return (
            <li key={node.name}>
              <button
                type="button"
                aria-expanded={!isCollapsed}
                onClick={() => toggle(node.name)}
                className="flex w-full items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[13px] font-medium text-slate-600 transition hover:bg-slate-100"
              >
                <span
                  aria-hidden="true"
                  className={`text-[10px] text-slate-400 transition-transform ${isCollapsed ? '-rotate-90' : ''}`}
                >
                  ▾
                </span>
                <span className="truncate">{node.name}</span>
              </button>
              {!isCollapsed && <div className="pl-4">{renderNodes(node.children)}</div>}
            </li>
          );
        }

        const active = node.key === activeKey;
        return (
          <li key={node.key}>
            <button
              type="button"
              onClick={() => onSelect(node.key)}
              className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-[13px] transition ${
                active
                  ? 'bg-indigo-50 font-medium text-indigo-700'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 shrink-0 rounded-full ${active ? 'bg-indigo-500' : 'bg-slate-300'}`}
              />
              <span className="truncate">{node.name}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );

  return (
    <aside className="w-60 shrink-0 overflow-y-auto border-r border-slate-200 bg-white px-2.5 py-3">
      <div className="px-2.5 pb-2 pt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
        目录
      </div>
      {renderNodes(catalog)}
    </aside>
  );
}
