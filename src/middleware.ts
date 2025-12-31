import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getToken } from 'next-auth/jwt'

export async function middleware(request: NextRequest) {
    const token = await getToken({ req: request })
    const url = request.nextUrl

    // Removed auth page redirects since auth pages are deleted

    return NextResponse.next()  // Allow request to proceed
}

export const config = {
    matcher: ['/'],
};