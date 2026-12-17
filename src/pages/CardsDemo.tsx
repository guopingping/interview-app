const CARDS = [
  { tag: '示例', title: '第一张卡片', desc: '用于展示卡片样式的一个占位内容。' },
  { tag: '示例', title: '第二张卡片', desc: '网格会自动换行，适配不同宽度。' },
  { tag: '示例', title: '第三张卡片', desc: '每张卡片都可以独立替换成真实内容。' },
  { tag: '示例', title: '第四张卡片', desc: '留白和间距保持统一。' },
];

export default function CardsDemo() {
  return (
    <div>
      <h1 className="text-xl font-semibold tracking-tight text-slate-900">卡片展示</h1>
      <div className="mt-6 grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4">
        {CARDS.map((card) => (
          <div key={card.title} className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <span className="inline-block rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-medium text-indigo-600">
              {card.tag}
            </span>
            <h3 className="mt-3 text-sm font-semibold text-slate-800">{card.title}</h3>
            <p className="mt-1 text-[13px] text-slate-500">{card.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
