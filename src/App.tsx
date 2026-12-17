import { useState } from 'react';
import Sidebar from './components/Sidebar';
import { DEFAULT_PAGE_KEY, catalog, findPage } from './catalog';

export default function App() {
  const [activeKey, setActiveKey] = useState(DEFAULT_PAGE_KEY);

  const page = findPage(catalog, activeKey) ?? findPage(catalog, DEFAULT_PAGE_KEY);
  const Page = page?.component;

  return (
    <div className="flex h-screen flex-col bg-slate-100 text-slate-800">
      <header className="flex h-[52px] shrink-0 items-center gap-2.5 border-b border-slate-200 bg-white px-5">
        <span aria-hidden="true" className="text-sm text-indigo-600">
          ◆
        </span>
        <span className="text-[15px] font-semibold">演示文档</span>
        <span className="ml-auto text-xs text-slate-400">左侧选择目录，右侧查看效果</span>
      </header>

      <div className="flex min-h-0 flex-1">
        <Sidebar activeKey={activeKey} onSelect={setActiveKey} />
        <main className="min-w-0 flex-1 overflow-y-auto p-6">
          {Page ? <Page /> : <p className="text-sm text-slate-400">页面不存在</p>}
        </main>
      </div>
    </div>
  );
}
