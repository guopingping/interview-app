const SWATCHES = [
  { name: '主色', value: '#4f46e5', className: 'bg-indigo-600' },
  { name: '正文', value: '#1f2937', className: 'bg-slate-800' },
  { name: '次要文字', value: '#94a3b8', className: 'bg-slate-400' },
  { name: '分隔线', value: '#e2e8f0', className: 'bg-slate-200' },
];

export default function StyleDemo() {
  return (
    <div className="max-w-2xl text-slate-700">
      <h1 className="text-xl font-semibold tracking-tight text-slate-900">样式说明</h1>

      <section className="mt-6">
        <h2 className="text-sm font-semibold text-slate-900">布局</h2>
        <p className="mt-2 text-sm text-slate-600">
          整体为左右两栏：左侧目录固定宽度{' '}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">240px</code>，右侧内容区域自适应剩余空间。
        </p>
      </section>

      <section className="mt-6">
        <h2 className="text-sm font-semibold text-slate-900">颜色</h2>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {SWATCHES.map((swatch) => (
            <div key={swatch.name} className="rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-200">
              <div className={`h-10 w-full rounded-lg ${swatch.className}`} />
              <div className="mt-2 text-xs font-medium text-slate-700">{swatch.name}</div>
              <div className="text-[11px] tabular-nums text-slate-400">{swatch.value}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6">
        <h2 className="text-sm font-semibold text-slate-900">字体</h2>
        <p className="mt-2 text-sm text-slate-600">
          使用系统字体栈，中文优先 PingFang SC / Microsoft YaHei。
        </p>
      </section>
    </div>
  );
}
