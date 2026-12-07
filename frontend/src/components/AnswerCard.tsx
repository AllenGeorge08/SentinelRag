import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

export function AnswerCard({ answer, documents }: { answer: string; documents: { title: string; page: number }[] }) {
  if (!answer) return null

  const refused = answer.trim().toLowerCase() === 'not found in the documents.'

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 md:p-6">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xs font-semibold text-slate-900 uppercase tracking-wider">Answer</h2>
        {refused && (
          <span className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 text-[10px] font-medium border border-amber-200">
            No match in documents
          </span>
        )}
      </div>

      <div className="prose prose-sm max-w-none text-slate-800 leading-relaxed">
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={{
          p: ({ node, ...props }) => (
            <p {...props} className={refused ? 'text-amber-700 italic' : undefined} />
          ),
        }}>
          {answer}
        </ReactMarkdown>
      </div>

      {documents?.length && (
        <p className="mt-3 text-[10px] text-slate-400">
          {documents.length} source document{documents.length > 1 ? 's' : ''} used
        </p>
      )}
    </section>
  )
}
