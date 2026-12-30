import { NextRequest, NextResponse } from 'next/server'

const RANGE_URL = 'https://4stash.roasttid.com/range'
const QUERY_URL = 'https://4stash.roasttid.com/query-data'

async function postWorker(url: string, payload: Record<string, unknown>) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    cache: 'no-store',
  })

  if (!response.ok) {
    throw new Error(`Feature service returned ${response.status}`)
  }

  return response.json()
}

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get('query')?.trim() ?? ''

  try {
    if (query) {
      const payload = await postWorker(QUERY_URL, {
        data: query.slice(0, 200),
        topK: 200,
        includeMetadata: true,
        includeData: false,
        includeVectors: false,
      })
      if (!Array.isArray(payload?.result)) {
        throw new Error('The search response does not match the feature catalog contract.')
      }
      const features = payload.result
      if (features.some((feature: { id?: unknown; metadata?: { name?: unknown } }) =>
        typeof feature?.id !== 'string' || typeof feature.metadata?.name !== 'string'
      )) {
        throw new Error('The search response contains an invalid feature.')
      }
      return NextResponse.json({ features }, { headers: { 'Cache-Control': 'no-store' } })
    }

    const payload = await postWorker(RANGE_URL, {
      cursor: '0',
      limit: 1000,
      includeMetadata: true,
      includeData: false,
      includeVectors: false,
    })
    if (!Array.isArray(payload?.result?.vectors)) {
      throw new Error('The range response does not match the feature catalog contract.')
    }
    const features = payload.result.vectors
    if (features.some((feature: { id?: unknown; metadata?: { name?: unknown } }) =>
      typeof feature?.id !== 'string' || typeof feature.metadata?.name !== 'string'
    )) {
      throw new Error('The range response contains an invalid feature.')
    }
    return NextResponse.json({ features }, { headers: { 'Cache-Control': 'no-store' } })
  } catch {
    return NextResponse.json(
      { error: 'The feature catalog could not be loaded.' },
      { status: 502, headers: { 'Cache-Control': 'no-store' } },
    )
  }
}
