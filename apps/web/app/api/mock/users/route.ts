import { NextResponse } from 'next/server'
import users from '../../../../mocks/users.json'

export const revalidate = 0

export async function GET() {
  return NextResponse.json(users)
}

