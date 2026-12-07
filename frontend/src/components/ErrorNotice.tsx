export function ErrorNotice({
  error,
  stage,
  jobId,
}: {
  error: string | null
  stage: string
  jobId: string | null
}) {
  const show = stage === 'failed' || stage === 'not_found' || stage === 'timeout' || !!error
  if (!show) return null

  let title = 'Error'
  let desc = error ?? ''

  if (stage === 'not_found') {
    title = 'Job not found'
    desc = 'The job ID could not be located on the server.'
  } else if (stage === 'timeout') {
    title = 'Request timed out'
    desc = 'The server took too long to respond. Please try again.'
  } else if (stage === 'failed') {
    title = 'Job failed'
    desc = error ?? 'The background job did not complete.'
  }

  return (
    <div className="rounded-xl border border-rose-200 bg-rose-50 p-4">
      <div className="flex gap-2">
        <div className="h-5 w-5 rounded-full bg-rose-200 flex items-center justify-center text-rose-700 text-xs font-bold">
          !
        </div>
        <div>
          <h3 className="text-sm font-semibold text-rose-900">{title}</h3>
          <p className="text-xs text-rose-700 mt-0.5">{desc}</p>
        </div>
      </div>
      {jobId && (
        <div className="mt-3 flex items-center gap-2">
          <span className="text-xs text-rose-600">Job ID:</span>
          <code className="text-xs text-rose-700 bg-rose-100/50 px-1.5 py-0.5 rounded">
            {jobId}
          </code>
        </div>
      )}
    </div>
  )
}
