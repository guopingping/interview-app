export default function Intro() {
  return (
    <div className="mx-auto max-w-2xl text-slate-700">
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900">介绍</h1>
      <p className="mt-2 text-sm text-slate-500">
        左侧是目录，右侧展示当前选中页面的效果。
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed">
        <section>
          <h2 className="text-sm font-semibold text-slate-900">怎么用</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-600">
            <li>点击左侧条目，右侧切换到对应页面。</li>
            <li>点击文件夹名称可以折叠或展开。</li>
            <li>选中的条目会高亮显示。</li>
          </ul>
        </section>

        <section>
          <h2 className="text-sm font-semibold text-slate-900">新增一个页面</h2>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-slate-600">
            <li>
              在 <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">src/pages/</code> 下新建组件。
            </li>
            <li>
              在 <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">src/catalog.ts</code> 的{' '}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">catalog</code> 数组里登记一条。
            </li>
            <li>保存，左侧目录和右侧展示会自动更新。</li>
          </ol>
        </section>

        <section>
          <h2 className="text-sm font-semibold text-slate-900">关于默认页</h2>
          <p className="mt-2 text-slate-600">这里只放简单介绍信息，不承载业务内容。</p>
        </section>
      </div>
    </div>
  );
}
