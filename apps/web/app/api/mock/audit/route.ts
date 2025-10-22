import { NextResponse } from 'next/server'
import data from '../../../../mocks/audit.json'

export const revalidate = 0

export async function GET() {
  return NextResponse.json(data)
}

