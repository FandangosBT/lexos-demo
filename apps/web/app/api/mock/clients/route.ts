import { NextResponse } from 'next/server'
import clients from '../../../../mocks/clients.json'

export const revalidate = 0

export async function GET() {
  return NextResponse.json(clients)
}

