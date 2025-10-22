import { NextResponse } from 'next/server'
import processes from '../../../../mocks/processes.json'

export const revalidate = 0

export async function GET() {
  return NextResponse.json(processes)
}

