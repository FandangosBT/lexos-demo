import { NextResponse } from 'next/server'
import notifications from '../../../../mocks/notifications.json'

export const revalidate = 0

export async function GET() {
  return NextResponse.json(notifications)
}

