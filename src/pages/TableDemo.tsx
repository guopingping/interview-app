const ROWS = [
  { name: '示例数据一', type: '基础', status: '正常', updated: '2026-12-14' },
  { name: '示例数据二', type: '扩展', status: '正常', updated: '2026-12-13' },
  { name: '示例数据三', type: '基础', status: '待处理', updated: '2026-12-12' },
];

const STATUS_STYLE: Record<string, string> = {
  正常: 'bg-emerald-50 text-emerald-700',
  待处理: 'bg-amber-50 text-amber-700',
};

export default function TableDemo() {
  return (
    <div>
      <h1 className="text-xl font-semibold tracking-tight text-slate-900">表格展示</h1>
      <div className="mt-6 overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3 font-medium">名称</th>
              <th className="px-4 py-3 font-medium">类型</th>
              <th className="px-4 py-3 font-medium">状态</th>
              <th className="px-4 py-3 font-medium">更新时间</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {ROWS.map((row) => (
              <tr key={row.name} className="transition hover:bg-slate-50/70">
                <td className="px-4 py-3 font-medium text-slate-700">{row.name}</td>
                <td className="px-4 py-3 text-slate-500">{row.type}</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_STYLE[row.status]}`}
                  >
                    {row.status}
                  </span>
                </td>
                <td className="px-4 py-3 tabular-nums text-slate-500">{row.updated}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
