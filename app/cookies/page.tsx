import type { Metadata } from 'next';
import { LegalPageLayout } from '../components/SiteChrome';

export const metadata: Metadata = {
  title: 'Política de cookies',
  description: 'Información sobre el uso de cookies y tecnologías similares en Implementando Prevención.',
  alternates: { canonical: '/cookies' },
};

export default function CookiesPage() {
  return (
    <LegalPageLayout
      eyebrow="Información técnica"
      title="Política de cookies"
      intro="La configuración actual es sencilla: no utilizamos cookies publicitarias ni herramientas propias de analítica."
    >
      <section>
        <h2>1. Qué son las cookies</h2>
        <p>Las cookies son pequeños archivos o identificadores que un sitio web puede almacenar en el dispositivo para recordar información, prestar funciones técnicas o analizar la navegación.</p>
      </section>

      <section>
        <h2>2. Uso actual en esta web</h2>
        <p>Esta web no incorpora Google Analytics, píxeles publicitarios, herramientas de seguimiento comercial ni cookies propias no esenciales. Por ese motivo, en su configuración actual no se muestra un panel de consentimiento de cookies.</p>
        <p>La infraestructura de alojamiento puede utilizar elementos técnicos estrictamente necesarios para servir la web, protegerla o controlar el acceso durante la fase de revisión privada. Esos elementos no se utilizan por Implementando Prevención para elaborar perfiles publicitarios.</p>
      </section>

      <section>
        <h2>3. Enlaces a servicios externos</h2>
        <p>La web incluye enlaces a WhatsApp, el BOE, el INSST y la AEPD. Estos servicios pueden utilizar sus propias cookies o tecnologías equivalentes cuando los visitas. Su funcionamiento se rige por las políticas de cada proveedor.</p>
      </section>

      <section>
        <h2>4. Cambios futuros</h2>
        <p>Si en el futuro se incorporan analítica, publicidad, vídeos integrados u otras tecnologías no esenciales, esta política se actualizará y se solicitará el consentimiento previo cuando sea necesario.</p>
      </section>

      <section>
        <h2>5. Contacto</h2>
        <p>Para cualquier consulta sobre esta política puedes escribir a <a href="mailto:implementandoprevencion@gmail.com">implementandoprevencion@gmail.com</a>.</p>
      </section>

      <p className="legal-updated">Última actualización: 27 de agosto de 2026.</p>
    </LegalPageLayout>
  );
}
