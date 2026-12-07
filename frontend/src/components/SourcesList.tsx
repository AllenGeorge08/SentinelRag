import { SourceDoc } from '../lib/api'

function scoreColor(score: number | null | undefined) {
  if (score == null) return 'border-slate-200 bg-slate-100 text-slate-600'
  if (score >= 0.5) return 'border-emerald-200 bg-emerald-50 text-emerald-700'
  if (score >= 0.25) return 'border-amber-200 bg-amber-50 text-amber-700'
  return 'border-rose-200 bg-rose-50 text-rose-700'
}

export function SourcesList({ documents }: { documents: SourceDoc[] }) {
  if (!documents?.length) return null

  return (
    <section className="mt-4 rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-4 py-2">
        <h2 className="text-xs font-semibold text-slate-900 uppercase tracking-wider">Sources</h2>
      </div>
      <div className="divide-y divide-slate-100">
        {documents.map((doc, i) => (
          <details key={i} className="px-4 py-3 group">
            <summary className="flex items-center justify-between gap-2 cursor-pointer list-none text-sm font-medium text-slate-700 select-none">
              <div className="flex flex-col">
                <span className="text-slate-900">{doc.title}</span>
                <span className="text-xs text-slate-500">PDF p.{doc.page} · {doc.source}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className={`px-2 py-0.5 rounded-full border text-[10px] font-medium ${scoreColor(doc.rerank_score)}`}>
                  {doc.rerank_score != null ? doc.rerank_score.toFixed(2) : '—'}
                </span>
                <span className="text-[10px] text-slate-400">#{i + 1}</span>
              </div>
            </summary>
            <div className="mt-2 pt-2 border-t border-slate-100 text-xs text-slate-600 leading-relaxed max-w-[46ch]">
              {doc.text}
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}
