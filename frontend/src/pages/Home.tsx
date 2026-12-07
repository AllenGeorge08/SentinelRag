import { useQueryJob } from '../hooks/useQueryJob'
import { Header } from '../components/Header'
import { QueryForm } from '../components/QueryForm'
import { JobStatus } from '../components/JobStatus'
import { AnswerCard } from '../components/AnswerCard'
import { SourcesList } from '../components/SourcesList'
import { ErrorNotice } from '../components/ErrorNotice'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../components/ui/card'
import { Alert, AlertDescription, AlertTitle } from '../components/ui/alert'
import { Skeleton } from '../components/ui/skeleton'
import { Button } from '../components/ui/button'

export function Home() {
  const { stage, result, error, elapsedMs, jobId, submit, reset } = useQueryJob()
  const submitting = stage === 'submitting' || stage === 'queued' || stage === 'retrieving' || stage === 'generating'

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="max-w-3xl mx-auto px-4 py-8 md:py-12">
        {stage === 'idle' && (
          <Alert className="border-slate-200 bg-slate-50/50">
            <AlertTitle>Ask about AI security</AlertTitle>
            <AlertDescription>
              Submit a question and the RAG pipeline will retrieve context, rerank it, and return a grounded answer with page citations.
            </AlertDescription>
          </Alert>
        )}

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Question</CardTitle>
          </CardHeader>
          <CardContent>
            <QueryForm onSubmit={submit} disabled={submitting} />
            {submitting && (
              <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                <Skeleton className="h-3 w-16 rounded-full" />
                <span className="ml-2">Processing…</span>
              </div>
            )}
          </CardContent>
        </Card>

        {submitting && (
          <Card className="mt-4">
            <CardHeader>
              <CardTitle className="text-xs font-semibold uppercase tracking-wider">Status</CardTitle>
            </CardHeader>
            <CardContent className="p-3">
              <JobStatus stage={stage} elapsedMs={elapsedMs} />
            </CardContent>
          </Card>
        )}

        {(stage === 'completed' || stage === 'failed' || stage === 'not_found' || stage === 'timeout') && (
          <Card className="mt-4">
            <CardHeader className="pb-1">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider">
                {stage === 'completed'
                  ? 'Answer'
                  : stage === 'failed'
                    ? 'Job failed'
                    : stage === 'not_found'
                      ? 'Not found'
                      : 'Timed out'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {stage === 'completed' && result && (
                <>
                  <AnswerCard answer={result.formatted_answer ?? result.answer} documents={result.documents} />
                  <SourcesList documents={result.documents} />
                </>
              )}
              {stage === 'failed' && <ErrorNotice error={error} stage="failed" jobId={jobId} />}
              {stage === 'not_found' && <ErrorNotice error={null} stage="not_found" jobId={jobId} />}
              {stage === 'timeout' && <ErrorNotice error={error} stage="timeout" jobId={jobId} />}
              <CardFooter className="mt-4 pt-4">
                <Button variant="outline" size="sm" onClick={reset} disabled={submitting}>
                  New question
                </Button>
              </CardFooter>
            </CardContent>
          </Card>
        )}

        {!submitting && stage !== 'idle' && stage !== 'completed' && (
          <ErrorNotice error={error} stage={stage} jobId={jobId} />
        )}
      </main>
    </div>
  )
}
