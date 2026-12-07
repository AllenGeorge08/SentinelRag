import { Loader2, CheckCircle2, AlertCircle, Clock } from 'lucide-react'

const STAGE_CONFIG: Record<string, { label: string; badge: string; dot: string; Icon: React.ElementType }> = {
  queued: { label: 'Queued', badge: 'bg-amber-50 text-amber-700 border-amber-200', dot: 'bg-amber-400', Icon: Loader2 },
  retrieving: { label: 'Retrieving context', badge: 'bg-blue-50 text-blue-700 border-blue-200', dot: 'bg-blue-400', Icon: Loader2 },
  generating: { label: 'Generating answer', badge: 'bg-indigo-50 text-indigo-700 border-indigo-200', dot: 'bg-indigo-400', Icon: Loader2 },
  completed: { label: 'Completed', badge: 'bg-emerald-50 text-emerald-700 border-emerald-200', dot: 'bg-emerald-500', Icon: CheckCircle2 },
  failed: { label: 'Failed', badge: 'bg-rose-50 text-rose-700 border-rose-200', dot: 'bg-rose-500', Icon: AlertCircle },
  not_found: { label: 'Not found', badge: 'bg-slate-50 text-slate-700 border-slate-200', dot: 'bg-slate-500', Icon: AlertCircle },
  timeout: { label: 'Timed out', badge: 'bg-amber-50 text-amber-700 border-amber-200', dot: 'bg-amber-500', Icon: AlertCircle },
}

export function JobStatus({ stage, elapsedMs }: { stage: string; elapsedMs: number }) {
  if (stage === 'idle') return null

  const cfg = STAGE_CONFIG[stage] ?? {
    label: stage,
    badge: 'bg-slate-50 text-slate-700 border-slate-200',
    dot: 'bg-slate-500',
    Icon: Loader2,
  }
  const Icon = cfg.Icon
  const isSpinning = stage === 'queued' || stage === 'retrieving' || stage === 'generating'
  const secs = Math.max(0, Math.round(elapsedMs / 1000))

  return (
    <div className="flex items-center justify-between gap-3 px-3 py-2 rounded-lg border text-xs">
      <div className="flex items-center gap-2">
        <div className="h-2 w-2 rounded-full {cfg.dot} animate-pulse" />
        <Icon className={`h-3.5 w-3.5 ${isSpinning ? 'animate-spin' : ''}`} />
        <span className={`font-medium ${cfg.badge.split(' ')[0]}`}>{cfg.label}</span>
      </div>
      {secs > 0 && (
        <div className="flex items-center gap-1 text-slate-500">
          <Clock className="h-3 w-3" />
          <span>{secs}s</span>
        </div>
      )}
    </div>
  )
}
