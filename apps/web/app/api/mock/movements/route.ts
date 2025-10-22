import { NextResponse } from 'next/server'
import movements from '../../../../mocks/movements.json'

export const revalidate = 0

export async function GET() {
  return NextResponse.json(movements)
}

