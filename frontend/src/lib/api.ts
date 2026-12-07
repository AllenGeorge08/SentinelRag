const BASE = '/api'

export interface SourceDoc {
  title: string
  page: number
  source: string
  text: string
  rerank_score?: number | null
}

export interface RagResult {
  answer: string
  formatted_answer: string
  contexts: string[]
  documents: SourceDoc[]
}

export type JobState = 'completed' | 'failed' | 'active' | 'delayed' | 'not_found'

export interface JobStatus {
  status: JobState
  job_id: string
  result?: RagResult
  error?: string
  progress?: { stage?: string }
}

export async function submitQuery(query: string): Promise<{ job_id: string }> {
  const url = `${BASE}/chat?query=${encodeURIComponent(query)}`
  const res = await fetch(url, { method: 'POST' })
  if (!res.ok) throw new Error(`Submit failed (${res.status})`)
  const data = await res.json()
  return { job_id: data.job_id }
}

export async function fetchJobStatus(jobId: string): Promise<JobStatus> {
  const url = `${BASE}/job-status?job_id=${encodeURIComponent(jobId)}`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Status fetch failed (${res.status})`)
  return (await res.json()) as JobStatus
}
