import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { updateSession } from '@/lib/auth'

export async function middleware(request: NextRequest) {
    // Update session if it exists and needs refreshing
    const response = await updateSession(request)
    if (response) return response

    // Protected routes logic
    // If no session, redirect to login
    if (request.nextUrl.pathname.startsWith('/dashboard') ||
        request.nextUrl.pathname.startsWith('/test') ||
        request.nextUrl.pathname.startsWith('/result')) {

        const session = request.cookies.get('session')
        if (!session) {
            return NextResponse.redirect(new URL('/auth/login', request.url))
        }
    }

    return NextResponse.next()
}

export const config = {
    matcher: ['/dashboard/:path*', '/test/:path*', '/result/:path*', '/auth/:path*'],
}
