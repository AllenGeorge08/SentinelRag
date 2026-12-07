import { useState } from 'react'
import { Button } from './ui/button'
import { Textarea } from './ui/textarea'
import { Send } from 'lucide-react'

const EXAMPLES = [
  'What are the key risks of prompt injection in LLM applications?',
  'How does OWASP recommend mitigating data exfiltration via AI agents?',
  'Summarize the NIST AI RMF governance approach for high-risk systems.',
]

export function QueryForm({ onSubmit, disabled }: { onSubmit: (q: string) => void; disabled?: boolean }) {
  const [value, setValue] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const q = value.trim()
    if (!q || disabled) return
    onSubmit(q)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e as unknown as React.FormEvent)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="relative">
        <Textarea
          id="query"
          placeholder="Ask a question about AI security documentation…"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          rows={3}
          className="min-h-[110px] md:min-h-[140px]"
        />
        <Button
          type="submit"
          disabled={disabled || !value.trim()}
          className="absolute right-2 top-2 h-9 px-4 text-sm"
        >
          {disabled ? (
            <Send className="h-4 w-4 animate-spin text-slate-300" />
          ) : (
            <Send className="h-4 w-4" />
          )}
          <span className="ml-2 hidden sm:inline">{disabled ? 'Working…' : 'Ask'}</span>
        </Button>
      </div>

      <div className="flex flex-wrap gap-2">
        {EXAMPLES.map((ex, i) => (
          <button
            key={i}
            type="button"
            onClick={() => {
              setValue(ex)
              onSubmit(ex)
            }}
            disabled={disabled}
            className="flex-1 min-w-[200px] px-3 py-2 text-xs text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:pointer-events-none text-left transition"
          >
            {ex}
          </button>
        ))}
      </div>

      <p className="text-xs text-slate-500">
        Press{' '}
        <kbd className="px-1.5 py-0.5 rounded border border-slate-200 text-[10px]">Enter</kbd>{' '}
        to submit • <kbd className="px-1.5 py-0.5 rounded border border-slate-200 text-[10px]">Shift</kbd>{' '}+{' '}
        <kbd className="px-1.5 py-0.5 rounded border border-slate-200 text-[10px]">Enter</kbd> for a new line
      </p>
    </form>
  )
}
