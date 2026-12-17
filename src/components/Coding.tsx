import { useState } from 'react';

export default function Coding() {
  const [count, setCount] = useState(0);

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <h2 className="text-lg font-semibold text-slate-800">现场写代码</h2>
      <p className="mt-1 text-sm text-slate-500">
        这个组件在 <code className="rounded bg-slate-100 px-1.5 py-0.5">src/components/Coding.tsx</code>，改这里保存即可看到效果。
      </p>
      <div className="mt-4 flex items-center gap-3">
        <button
          type="button"
          onClick={() => setCount((c) => c + 1)}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500"
        >
          点击 +1
        </button>
        <span className="tabular-nums text-2xl font-semibold text-indigo-600">{count}</span>
      </div>
    </div>
  );
}
