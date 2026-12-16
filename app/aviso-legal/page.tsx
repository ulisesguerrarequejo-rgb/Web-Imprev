import type { Metadata } from 'next';
import { LegalPageLayout } from '../components/SiteChrome';

export const metadata: Metadata = {
  title: 'Aviso legal',
  description: 'Información sobre la titularidad y las condiciones de uso del sitio de Implementando Prevención.',
  alternates: { canonical: '/aviso-legal' },
  robots: { index: false, follow: false },
};

export default function LegalNoticePage() {
  return (
    <LegalPageLayout
      eyebrow="Información legal"
      title="Aviso legal"
      intro="Titularidad, finalidad y condiciones básicas de uso de este sitio web profesional."
    >
      <aside className="legal-status" role="note">
        <strong>Versión de trabajo para revisión privada</strong>
        <p>Antes de abrir la web al público deben incorporarse el NIF, el domicilio social y los datos de inscripción en el Registro Mercantil de la sociedad titular.</p>
      </aside>

      <section>
        <h2>1. Titularidad del sitio</h2>
        <dl className="legal-data">
          <div><dt>Titular</dt><dd>Implementado Prevención, S.L.</dd></div>
          <div><dt>Nombre comercial</dt><dd>Implementando Prevención</dd></div>
          <div><dt>Responsable técnico</dt><dd>Ulises Guerra Requejo</dd></div>
          <div><dt>Actividad</dt><dd>Asistencia técnica externa en documentación preventiva y seguridad y salud en obras de construcción.</dd></div>
          <div><dt>Correo</dt><dd><a href="mailto:implementandoprevencion@gmail.com">implementandoprevencion@gmail.com</a></dd></div>
          <div><dt>Teléfono</dt><dd><a href="tel:+34607073928">607 07 39 28</a></dd></div>
        </dl>
      </section>

      <section>
        <h2>2. Finalidad y alcance</h2>
        <p>Este sitio informa sobre servicios profesionales de redacción y adaptación de Planes de Seguridad y Salud, Documentos de Gestión Preventiva y asesoramiento técnico en prevención de riesgos laborales. La información publicada es general y no sustituye el análisis particular de cada obra ni la documentación contractual que se acuerde con el cliente.</p>
      </section>

      <section>
        <h2>3. Tarifas y contratación</h2>
        <p>Las cantidades mostradas por la calculadora son referencias orientativas y se expresan sin IVA. El alcance, el precio, la disponibilidad y el plazo se confirman después de revisar la información y la documentación de la obra. El formulario de esta web no realiza cobros ni formaliza por sí solo la contratación.</p>
      </section>

      <section>
        <h2>4. Responsabilidades profesionales</h2>
        <p>La asistencia externa a la redacción no sustituye las obligaciones legales de cada interviniente. En obras con proyecto, el contratista asume y firma el PSS y lo somete a la aprobación del coordinador de seguridad y salud, o de la dirección facultativa cuando no sea necesaria su designación. En obras sin proyecto, el Documento de Gestión Preventiva se supervisa por cuenta del promotor a través del técnico competente designado; si intervienen varias empresas o autónomos, el coordinador de seguridad y salud comprueba su idoneidad y le da el visto bueno. Las empresas que ejecutan los trabajos deben facilitar información veraz e implantar efectivamente las medidas previstas en obra.</p>
      </section>

      <section>
        <h2>5. Propiedad intelectual y enlaces</h2>
        <p>Los textos, elementos gráficos y demás contenidos propios de este sitio no pueden reproducirse o reutilizarse con fines comerciales sin autorización. Los enlaces externos se ofrecen como referencia; sus contenidos y disponibilidad dependen de sus respectivos titulares.</p>
      </section>

      <section>
        <h2>6. Protección de datos y cookies</h2>
        <p>El tratamiento de datos personales y el uso de tecnologías de almacenamiento se explican en la <a href="/privacidad">Política de privacidad</a> y la <a href="/cookies">Política de cookies</a>.</p>
      </section>

      <p className="legal-updated">Última actualización: 16 de diciembre de 2026.</p>
    </LegalPageLayout>
  );
}
