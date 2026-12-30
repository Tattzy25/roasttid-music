import { NextRequest, NextResponse } from 'next/server'

const FETCH_URL = 'https://4stash.roasttid.com/fetch'

export async function POST(request: NextRequest) {
  let id: unknown

  try {
    const body = await request.json()
    id = body?.id
  } catch {
    return NextResponse.json({ error: 'A feature ID is required.' }, { status: 400 })
  }

  if (typeof id !== 'string' || id.trim().length === 0 || id.length > 512) {
    return NextResponse.json({ error: 'A valid feature ID is required.' }, { status: 400 })
  }

  try {
    const response = await fetch(FETCH_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ids: [id],
        includeMetadata: true,
        includeData: true,
        includeVectors: false,
      }),
      cache: 'no-store',
    })

    if (!response.ok) {
      throw new Error(`Feature service returned ${response.status}`)
    }

    const payload = await response.json()
    if (!Array.isArray(payload) || !payload[0] || typeof payload[0].id !== 'string' || typeof payload[0].metadata?.name !== 'string') {
      throw new Error('The selected feature response does not match the feature catalog contract.')
    }
    const feature = payload[0]
    if (feature.id !== id) {
      throw new Error('The feature response ID did not match the requested ID.')
    }

    return NextResponse.json({ feature }, { headers: { 'Cache-Control': 'no-store' } })
  } catch {
    return NextResponse.json(
      { error: 'The selected feature could not be loaded.' },
      { status: 502, headers: { 'Cache-Control': 'no-store' } },
    )
  }
}
