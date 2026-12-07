export function Header() {
  return (
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-20">
      <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-6">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-xl bg-slate-900 flex items-center justify-center text-white font-bold text-lg tracking-tighter">
            S
          </div>
          <div>
            <h1 className="text-sm font-semibold text-slate-900 tracking-tight">SentinelRag</h1>
            <p className="text-xs text-slate-500">Hybrid RAG · Qdrant · BullMQ · LangSmith</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            System online
          </span>
        </div>
      </div>
    </header>
  )
}
