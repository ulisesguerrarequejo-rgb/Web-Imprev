import type { ReactNode } from 'react';

const email = 'implementandoprevencion@gmail.com';
const emailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent('Consulta sobre documentación preventiva')}`;

export function SiteHeader({ home = false }: { home?: boolean }) {
  const href = (anchor: string) => home ? anchor : `/${anchor}`;

  return (
    <header className="site-header">
      <a className="brand" href={home ? '#inicio' : '/'} aria-label="Implementando Prevención, inicio">
        <span className="brand-mark" aria-hidden="true" />
      </a>
      <nav aria-label="Navegación principal">
        <a href={href('#servicios')}>Servicios</a>
        <a href={href('#como-funciona')}>Cómo funciona</a>
        <a href={href('#profesional')}>Quién lo redacta</a>
        <a href={href('#preguntas')}>Preguntas</a>
      </nav>
      <a className="header-cta" href={href('#calculadora')}>Calcular precio</a>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer>
      <div className="footer-brand">
        <span className="footer-logo" role="img" aria-label="Implementando Prevención" />
        <div>
          <strong>Implementando Prevención</strong>
          <small>Marca comercial de Implementado Prevención, S.L.</small>
        </div>
      </div>
      <div className="footer-contact">
        <a href="tel:+34607073928">607 07 39 28</a>
        <a href={emailUrl} target="_blank" rel="noreferrer" aria-label={`Escribir un correo a ${email}`}>{email}</a>
      </div>
      <p>Servicios profesionales para empresas con actividad en España.</p>
      <div className="footer-bottom">
        <span>© 2026 Implementado Prevención, S.L.</span>
        <nav className="footer-legal-nav" aria-label="Información legal">
          <a href="/aviso-legal">Aviso legal</a>
          <a href="/privacidad">Privacidad</a>
          <a href="/cookies">Cookies</a>
        </nav>
      </div>
    </footer>
  );
}

export function LegalPageLayout({ eyebrow, title, intro, children }: {
  eyebrow: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main className="legal-page">
        <header className="legal-page-heading">
          <p className="eyebrow"><span /> {eyebrow}</p>
          <h1>{title}</h1>
          <p>{intro}</p>
        </header>
        <div className="legal-page-content">{children}</div>
      </main>
      <SiteFooter />
    </>
  );
}
