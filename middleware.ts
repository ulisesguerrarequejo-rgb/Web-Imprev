import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Redirige el dominio de producción de workers.dev al dominio canónico.
// La comparación exacta del host deja intactas las vistas previas
// (*-web-imprev...) y el dominio principal.
export function middleware(request: NextRequest) {
  if (
    request.nextUrl.hostname === 'web-imprev.ulises-guerra-requejo.workers.dev' ||
    request.nextUrl.pathname === '/__prueba-middleware-seo'
  ) {
    const url = request.nextUrl.clone();
    url.protocol = 'https:';
    url.hostname = 'www.implementandoprevencion.es';
    url.port = '';
    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/:path*',
};
