import { useCallback, useRef, useState } from 'react'
import { fetchJobStatus, JobStatus, RagResult, submitQuery } from '../lib/api'

type Stage =
  | 'idle'
  | 'submitting'
  | 'queued'
  | 'retrieving'
  | 'generating'
  | 'completed'
  | 'failed'
  | 'not_found'
  | 'timeout'

interface UseQueryJob {
  stage: Stage
  result: RagResult | null
  error: string | null
  elapsedMs: number
  jobId: string | null
  submitting: boolean
  submit: (query: string) => Promise<void>
  reset: () => void
}

const POLL_INTERVAL = 900
const HARD_TIMEOUT_MS = 120_000

export function useQueryJob(): UseQueryJob {
  const [stage, setStage] = useState<Stage>('idle')
  const [result, setResult] = useState<RagResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [jobId, setJobId] = useState<string | null>(null)
  const [elapsedMs, setElapsedMs] = useState(0)

  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const startRef = useRef<number>(0)

  const clearTimers = useCallback(() => {
    if (pollRef.current) {
      clearInterval(pollRef.current)
      pollRef.current = null
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }, [])

  const reset = useCallback(() => {
    clearTimers()
    setStage('idle')
    setResult(null)
    setError(null)
    setJobId(null)
    setElapsedMs(0)
    startRef.current = 0
  }, [clearTimers])

  const startPolling = useCallback(
    (id: string) => {
      timeoutRef.current = setTimeout(() => {
        clearTimers()
        setStage('timeout')
        setError('Request timed out after 120 seconds.')
      }, HARD_TIMEOUT_MS)

      pollRef.current = setInterval(async () => {
        let status: JobStatus
        try {
          status = await fetchJobStatus(id)
        } catch (e) {
          setStage('failed')
          setError(e instanceof Error ? e.message : String(e))
          return
        }

        setElapsedMs(Date.now() - startRef.current)

        if (status.status === 'completed') {
          clearTimers()
          setStage('completed')
          setResult(status.result ?? null)
          return
        }

        if (status.status === 'failed') {
          clearTimers()
          setStage('failed')
          setError(status.error ?? 'Job failed')
          return
        }

        if (status.status === 'not_found') {
          clearTimers()
          setStage('not_found')
          setError('Job not found on the server.')
          return
        }

        const progress = status.progress?.stage
        if (progress === 'retrieving') setStage('retrieving')
        else if (progress === 'generating') setStage('generating')
        else setStage('queued')
      }, POLL_INTERVAL)
    },
    [clearTimers]
  )

  const submit = useCallback(
    async (query: string) => {
      clearTimers()
      setStage('submitting')
      setResult(null)
      setError(null)
      setElapsedMs(0)
      setJobId(null)
      startRef.current = Date.now()

      try {
        const { job_id } = await submitQuery(query)
        setJobId(job_id)
        setStage('queued')
        startPolling(job_id)
      } catch (e) {
        setStage('failed')
        setError(e instanceof Error ? e.message : String(e))
      }
    },
    [clearTimers, startPolling]
  )

  return {
    stage,
    result,
    error,
    elapsedMs,
    jobId,
    submitting: stage === 'submitting' || stage === 'queued' || stage === 'retrieving' || stage === 'generating',
    submit,
    reset,
  }
}
