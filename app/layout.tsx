import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

// Keep production metadata canonical even when the build runs in GitHub Actions
// without a separately configured NEXT_PUBLIC_SITE_URL variable.
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://web-imprev.ulises-guerra-requejo.workers.dev').replace(/\/+$/, '');

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: 'Planes de Seguridad y Salud | Implementando Prevención',
    template: '%s | Implementando Prevención',
  },
  description: 'Redacción técnica de Planes de Seguridad y Salud y Documentos de Gestión Preventiva para obras en España.',
  alternates: { canonical: '/' },
  icons: { icon: '/icon.svg' },
  openGraph: {
    title: 'Planes de Seguridad y Salud | Implementando Prevención',
    description: 'Documentación preventiva para obras en España, con revisión técnica, precio orientativo por PEM y un proceso claro.',
    type: 'website',
    locale: 'es_ES',
    ...(siteUrl ? { url: siteUrl } : {}),
    siteName: 'Implementando Prevención',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Planes de Seguridad y Salud — documentación preventiva para obras en España' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Planes de Seguridad y Salud | Implementando Prevención',
    description: 'Documentación preventiva para obras en España.',
    images: ['/og.jpg'],
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Implementando Prevención',
  legalName: 'Implementado Prevención, S.L.',
  ...(siteUrl ? { url: siteUrl } : {}),
  email: 'implementandoprevencion@gmail.com',
  telephone: '+34607073928',
  areaServed: { '@type': 'Country', name: 'España' },
  description: 'Redacción técnica de Planes de Seguridad y Salud y Documentos de Gestión Preventiva para obras en España.',
  knowsAbout: ['Planes de Seguridad y Salud', 'Documentos de Gestión Preventiva', 'Prevención de riesgos laborales en construcción'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        {children}
      </body>
    </html>
  );
}
