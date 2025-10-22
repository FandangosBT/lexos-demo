import { NextResponse } from 'next/server'
import prefs from '../../../../mocks/preferences.json'

export const revalidate = 0

export async function GET() {
  return NextResponse.json(prefs)
}

