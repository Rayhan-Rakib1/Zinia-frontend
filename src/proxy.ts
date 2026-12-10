import type { NextRequest } from 'next/server'

// This function can be marked `async` if using `await` inside
export function proxy(request: NextRequest) {
}


export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
