import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Ticket, TicketStats } from '../types';

const PRIORITY_LABEL: Record<Ticket['priority'], string> = {
  high: '高',
  normal: '中',
  low: '低',
};

const PRIORITY_STYLE: Record<Ticket['priority'], string> = {
  high: 'bg-rose-50 text-rose-700 ring-rose-600/20',
  normal: 'bg-slate-50 text-slate-600 ring-slate-500/20',
  low: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
};

const STATUS_LABEL: Record<Ticket['status'], string> = {
  open: '待处理',
  processing: '处理中',
  closed: '已关闭',
};

const STATUS_STYLE: Record<Ticket['status'], string> = {
  open: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  processing: 'bg-sky-50 text-sky-700 ring-sky-600/20',
  closed: 'bg-slate-100 text-slate-500 ring-slate-500/20',
};

const PAGE_SIZE = 6;

export default function Tickets() {
  const [rows, setRows] = useState<Ticket[]>([]);
  const [total, setTotal] = useState(0);
  const [stats, setStats] = useState<TicketStats | null>(null);
  const [page, setPage] = useState(1);
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadTickets = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({ page: String(page), size: String(PAGE_SIZE) });
      if (q) params.set('q', q);
      if (status) params.set('status', status);
      const res = await fetch(`/api/tickets?${params}`);
      if (!res.ok) throw new Error(`GET /api/tickets ${res.status}`);
      const data = (await res.json()) as { rows: Ticket[]; total: number };
      setRows(data.rows);
      setTotal(data.total);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  }, [page, q, status]);

  const loadStats = useCallback(async () => {
    try {
      const res = await fetch('/api/stats');
      if (res.ok) setStats((await res.json()) as TicketStats);
    } catch {
      /* 统计失败不影响列表 */
    }
  }, []);

  useEffect(() => {
    loadTickets();
  }, [loadTickets]);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const statCards = useMemo(
    () => [
      { label: '待处理', value: stats?.open ?? '—', tone: 'text-amber-600' },
      { label: '处理中', value: stats?.processing ?? '—', tone: 'text-sky-600' },
      { label: '已关闭', value: stats?.closed ?? '—', tone: 'text-slate-500' },
      { label: '高优先级未关', value: stats?.highOpen ?? '—', tone: 'text-rose-600' },
    ],
    [stats],
  );

  const advance = async (ticket: Ticket) => {
    const res = await fetch(`/api/tickets/${ticket.id}/status`, { method: 'PATCH' });
    if (!res.ok) {
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      setError(body.error ?? '状态流转失败');
      return;
    }
    await Promise.all([loadTickets(), loadStats()]);
  };

  return (
    <div>
      <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">客服工单看板</h1>
          <p className="mt-1 text-sm text-slate-500">
            前端已经写好，数据全部来自 <code className="rounded bg-slate-200/70 px-1.5 py-0.5 text-xs">/api</code>
            （Vite 已代理到本地 Express + SQLite）。
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            loadTickets();
            loadStats();
          }}
          className="rounded-lg bg-white px-3.5 py-2 text-sm font-medium ring-1 ring-slate-300 transition hover:bg-slate-50"
        >
          刷新
        </button>
      </header>

      <section className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        {statCards.map((card) => (
          <div key={card.label} className="rounded-xl bg-white px-5 py-4 shadow-sm ring-1 ring-slate-200">
            <div className="text-xs font-medium text-slate-500">{card.label}</div>
            <div className={`mt-1 text-3xl font-semibold tabular-nums ${card.tone}`}>{card.value}</div>
          </div>
        ))}
      </section>

      <section className="mb-4 flex flex-wrap items-center gap-2">
        <input
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setPage(1);
          }}
          placeholder="搜索标题…"
          className="w-56 rounded-lg bg-white px-3 py-2 text-sm ring-1 ring-slate-300 outline-none transition focus:ring-2 focus:ring-indigo-500"
        />
        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
          className="rounded-lg bg-white px-3 py-2 text-sm ring-1 ring-slate-300 outline-none transition focus:ring-2 focus:ring-indigo-500"
        >
          <option value="">全部状态</option>
          <option value="open">待处理</option>
          <option value="processing">处理中</option>
          <option value="closed">已关闭</option>
        </select>
        <div className="flex-1" />
        <span className="text-sm text-slate-500">{loading ? '加载中…' : `共 ${total} 条`}</span>
      </section>

      {error && (
        <div className="mb-4 rounded-lg bg-rose-50 px-4 py-3 text-sm text-rose-700 ring-1 ring-rose-200">
          {error} —— 确认后端已启动：<code className="text-xs">pnpm dev:full</code> 或另开终端
          <code className="mx-1 text-xs">pnpm server</code>
        </div>
      )}

      <div className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3 font-medium">ID</th>
              <th className="px-4 py-3 font-medium">标题</th>
              <th className="px-4 py-3 font-medium">优先级</th>
              <th className="px-4 py-3 font-medium">状态</th>
              <th className="px-4 py-3 font-medium">负责人</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((t) => (
              <tr key={t.id} className="transition hover:bg-slate-50/70">
                <td className="px-4 py-3 tabular-nums text-slate-400">#{t.id}</td>
                <td className="px-4 py-3 font-medium text-slate-700">{t.title}</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${PRIORITY_STYLE[t.priority]}`}
                  >
                    {PRIORITY_LABEL[t.priority]}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${STATUS_STYLE[t.status]}`}
                  >
                    {STATUS_LABEL[t.status]}
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-500">{t.assignee || '—'}</td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => advance(t)}
                    className="rounded-md px-2 py-1 text-xs font-medium text-indigo-600 ring-1 ring-transparent transition hover:bg-indigo-50 hover:ring-indigo-200"
                  >
                    推进状态
                  </button>
                </td>
              </tr>
            ))}
            {!rows.length && !loading && (
              <tr>
                <td colSpan={6} className="px-4 py-14 text-center text-sm text-slate-400">
                  没有符合条件的工单
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <footer className="flex items-center justify-between border-t border-slate-100 px-4 py-3 text-sm text-slate-500">
          <span>
            第 {page} / {pageCount} 页
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded-md px-2.5 py-1 ring-1 ring-slate-300 transition enabled:hover:bg-slate-50 disabled:opacity-40"
            >
              上一页
            </button>
            <button
              type="button"
              disabled={page >= pageCount}
              onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
              className="rounded-md px-2.5 py-1 ring-1 ring-slate-300 transition enabled:hover:bg-slate-50 disabled:opacity-40"
            >
              下一页
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
