import type { Metadata } from 'next';
import { LegalPageLayout } from '../components/SiteChrome';

export const metadata: Metadata = {
  title: 'Política de privacidad',
  description: 'Información sobre el tratamiento de datos personales en Implementando Prevención.',
  alternates: { canonical: '/privacidad' },
};

export default function PrivacyPage() {
  return (
    <LegalPageLayout
      eyebrow="Protección de datos"
      title="Política de privacidad"
      intro="Información clara sobre qué datos se utilizan al solicitar una revisión inicial y con qué finalidad."
    >
      <section>
        <h2>1. Responsable del tratamiento</h2>
        <p><strong>Implementado Prevención, S.L.</strong>, que opera con el nombre comercial Implementando Prevención.</p>
        <p>Contacto para cuestiones de privacidad: <a href="mailto:implementandoprevencion@gmail.com">implementandoprevencion@gmail.com</a> · <a href="tel:+34607073928">607 07 39 28</a>.</p>
      </section>

      <section>
        <h2>2. Datos tratados y procedencia</h2>
        <p>Cuando preparas una consulta se utilizan los datos que introduces: nombre, empresa, correo electrónico, teléfono, provincia, tipo de documentación y resumen de los trabajos. No se solicitan en este formulario categorías especiales de datos ni archivos técnicos.</p>
        <p>El formulario no envía ni almacena esos datos en un servidor de esta web. Al pulsar el botón se prepara un mensaje en WhatsApp y eres tú quien decide si continúa y lo envía desde ese servicio.</p>
      </section>

      <section>
        <h2>3. Finalidad y base jurídica</h2>
        <p>Los datos se utilizan para responder a la consulta, revisar inicialmente la necesidad documental, solicitar la información que falte y, si procede, preparar una propuesta de servicio. La base jurídica es la aplicación de medidas precontractuales solicitadas por la persona interesada.</p>
        <p>No se toman decisiones automatizadas ni se elaboran perfiles comerciales a partir del formulario.</p>
      </section>

      <section>
        <h2>4. Comunicaciones y servicios externos</h2>
        <p>La web no comunica los datos introducidos a terceros antes de que decidas enviar el mensaje. Si continúas mediante WhatsApp, el tratamiento realizado por WhatsApp/Meta se regirá por sus propias condiciones y política de privacidad. También puedes contactar directamente por teléfono o correo electrónico.</p>
      </section>

      <section>
        <h2>5. Conservación</h2>
        <p>Los datos recibidos se conservarán durante el tiempo necesario para atender la consulta y, si nace una relación profesional, durante su vigencia y los plazos legales exigibles. Las consultas que no den lugar a una relación profesional se eliminarán cuando dejen de ser necesarias para su atención, salvo que exista una obligación legal de conservación.</p>
      </section>

      <section>
        <h2>6. Derechos</h2>
        <p>Puedes solicitar el acceso, rectificación o supresión de tus datos, así como la limitación del tratamiento, oposición o portabilidad cuando resulten aplicables, escribiendo a <a href="mailto:implementandoprevencion@gmail.com">implementandoprevencion@gmail.com</a>. Para evitar accesos indebidos podrá solicitarse información que permita verificar la identidad.</p>
        <p>Si consideras que el tratamiento no se ajusta a la normativa, puedes presentar una reclamación ante la <a href="https://www.aepd.es" target="_blank" rel="noreferrer">Agencia Española de Protección de Datos</a>.</p>
      </section>

      <section>
        <h2>7. Seguridad y cambios</h2>
        <p>Se aplican medidas razonables para proteger los datos y limitar su uso a la finalidad indicada. Esta política se actualizará si cambian el formulario, los canales de contacto o los servicios tecnológicos utilizados.</p>
      </section>

      <p className="legal-updated">Última actualización: 27 de agosto de 2026.</p>
    </LegalPageLayout>
  );
}
