import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "../../components/SiteChrome";

const pageUrl =
  "https://www.implementandoprevencion.es/guias/pss-o-documento-de-gestion-preventiva/";

export const metadata: Metadata = {
  title: {
    absolute: "¿PSS o Documento de Gestión Preventiva? Qué necesita tu obra",
  },
  description:
    "La diferencia entre el Plan de Seguridad y Salud y el Documento de Gestión Preventiva depende de si la obra tiene proyecto. Tabla comparativa, errores frecuentes y documentación para pedir presupuesto.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "¿PSS o Documento de Gestión Preventiva? Qué necesita tu obra",
    description:
      "Con proyecto, PSS que desarrolla el ESS/EBSS. Sin proyecto, Documento de Gestión Preventiva. Compara régimen, aprobación y documentación de partida.",
    url: pageUrl,
    type: "article",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "¿Plan de Seguridad y Salud o Documento de Gestión Preventiva?",
  description:
    "Qué documento necesita una obra según tenga o no proyecto: Plan de Seguridad y Salud o Documento de Gestión Preventiva.",
  url: pageUrl,
  mainEntityOfPage: pageUrl,
  datePublished: "2026-12-15",
  dateModified: "2026-12-15",
  inLanguage: "es-ES",
  author: {
    "@type": "Organization",
    name: "Implementando Prevención",
    url: "https://www.implementandoprevencion.es/",
  },
  publisher: {
    "@type": "Organization",
    name: "Implementando Prevención",
    url: "https://www.implementandoprevencion.es/",
  },
};

const whatsappUrl =
  "https://wa.me/34607073928?text=Hola%2C%20quiero%20pedir%20presupuesto%20para%20un%20PSS%20o%20un%20Documento%20de%20Gesti%C3%B3n%20Preventiva.";

export default function PssVsDgpGuidePage() {
  return (
    <>
      <SiteHeader />
      <main className="content-page">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <article>
          <section className="section content-hero">
            <p className="eyebrow"><span />Guía comparativa</p>
            <h1>¿Plan de Seguridad y Salud o Documento de Gestión Preventiva?</h1>
            <p className="content-lead">
              Respuesta breve: depende de si la obra tiene proyecto. Si hay
              proyecto, el documento es el Plan de Seguridad y Salud (PSS),
              que desarrolla el Estudio o Estudio Básico de Seguridad y Salud
              (ESS/EBSS). Si no hay proyecto, el documento adecuado es el
              Documento de Gestión Preventiva, construido a partir de los
              trabajos reales para planificarlos, organizarlos, coordinarlos
              y controlarlos.
            </p>
            <div className="hero-actions">
              <Link className="primary-button" href="/pss-y-documento-de-gestion-preventiva/">
                Ver el servicio de redacción
              </Link>
              <a className="ghost-button" href={whatsappUrl} target="_blank" rel="noreferrer">
                Pedir presupuesto por WhatsApp
              </a>
            </div>
          </section>

          <section className="section content-section">
            <div className="section-heading">
              <p className="eyebrow"><span />Comparativa</p>
              <h2>Diferencias de un vistazo</h2>
            </div>
            <div className="comparison-table-wrap">
              <table className="comparison-table">
                <thead>
                  <tr>
                    <th scope="col">Aspecto</th>
                    <th scope="col">Obra con proyecto: PSS</th>
                    <th scope="col">Obra sin proyecto: Documento de Gestión Preventiva</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Régimen</th>
                    <td>Obra con proyecto: el contratista elabora el Plan de Seguridad y Salud en aplicación del Real Decreto 1627/1997.</td>
                    <td>Obra sin proyecto: no hay ESS/EBSS que desarrollar; la gestión preventiva se ordena en un documento específico de los trabajos.</td>
                  </tr>
                  <tr>
                    <th scope="row">Base documental</th>
                    <td>El ESS o EBSS del proyecto, junto con la memoria, los planos y el presupuesto.</td>
                    <td>La descripción de los trabajos reales, sus riesgos, los medios disponibles y las empresas y autónomos intervinientes.</td>
                  </tr>
                  <tr>
                    <th scope="row">Aprobación</th>
                    <td>El PSS se somete a la aprobación del Coordinador de Seguridad y Salud (CSS) antes del inicio de la obra.</td>
                    <td>No sigue el trámite formal de aprobación propio del PSS. Su supervisión se realiza por cuenta del promotor a través del técnico competente que este designe, sin que el promotor tenga que revisarlo personalmente. Cuando interviene más de una empresa, o una empresa y trabajadores autónomos, o varios autónomos, el promotor designa un coordinador de seguridad y salud durante la ejecución, que comprueba la idoneidad del documento, le da el visto bueno o propone las modificaciones necesarias antes de iniciar los trabajos.</td>
                  </tr>
                  <tr>
                    <th scope="row">Apertura de centro de trabajo</th>
                    <td>La comunicación de apertura se apoya en el PSS ya aprobado para esa obra.</td>
                    <td>La comunicación de apertura se apoya en la planificación preventiva de los trabajos; ello no convierte el documento en un PSS.</td>
                  </tr>
                  <tr>
                    <th scope="row">Documentación de partida</th>
                    <td>ESS/EBSS, memoria y planos, presupuesto o PEM, datos de empresa, medios, maquinaria y sistema de ejecución.</td>
                    <td>Descripción de trabajos, ubicación, plazo, empresas y autónomos intervinientes, medios y maquinaria.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="section content-section">
            <div className="section-heading">
              <p className="eyebrow"><span />Por qué se parecen</p>
              <h2>Distinto régimen, contenido emparentado</h2>
              <p>
                Ambos documentos persiguen lo mismo: que los trabajos se
                ejecuten con los riesgos evaluados y controlados. Por eso
                comparten gran parte del contenido práctico.
              </p>
            </div>
            <ul className="check-list content-list">
              <li>Evaluación de los riesgos de los trabajos y de cada fase</li>
              <li>Medidas preventivas y protecciones colectivas e individuales</li>
              <li>Procedimientos de trabajo seguros</li>
              <li>Medios, maquinaria y medios auxiliares previstos</li>
              <li>Coordinación entre empresas, subcontratas y autónomos</li>
            </ul>
            <p className="content-note">
              La diferencia no está en que uno sea «más completo» que el otro,
              sino en el régimen de la obra y en la base documental de la que
              parte cada uno.
            </p>
          </section>

          <section className="section content-section">
            <div className="section-heading">
              <p className="eyebrow"><span />Errores frecuentes</p>
              <h2>Lo que conviene evitar</h2>
            </div>
            <div className="content-grid">
              <article className="content-card">
                <h3>Llamar PSS a un documento de obra sin proyecto</h3>
                <p>Sin proyecto no hay ESS/EBSS que desarrollar, así que el documento no es un Plan de Seguridad y Salud aunque se le ponga ese nombre.</p>
              </article>
              <article className="content-card">
                <h3>Copiar un modelo sin adaptar</h3>
                <p>Un modelo genérico que no refleja tus medios, tu maquinaria ni tu sistema de ejecución no sirve para organizar la obra real.</p>
              </article>
              <article className="content-card">
                <h3>No aportar el ESS/EBSS</h3>
                <p>Sin el estudio de seguridad y salud del proyecto no se puede redactar un PSS que lo desarrolle: es la documentación de partida imprescindible.</p>
              </article>
              <article className="content-card">
                <h3>Confundir redacción con aprobación o implantación</h3>
                <p>La redacción externa es asistencia técnica. En el PSS, la asunción y firma y la tramitación de su aprobación son del contratista; en el DGP, la supervisión se realiza por cuenta del promotor a través del técnico competente designado, con el visto bueno del coordinador de seguridad y salud cuando intervienen varias empresas o autónomos. La implantación de las medidas corresponde a las empresas que ejecutan los trabajos.</p>
              </article>
            </div>
          </section>

          <section className="section content-section">
            <div className="section-heading">
              <p className="eyebrow"><span />Pedir presupuesto</p>
              <h2>Qué enviar en cada caso</h2>
            </div>
            <div className="content-grid">
              <article className="content-card">
                <h3>Si tu obra tiene proyecto (PSS)</h3>
                <ul className="check-list">
                  <li>ESS o EBSS</li>
                  <li>Memoria y planos</li>
                  <li>Presupuesto o PEM (el precio del PSS se fija según el PEM)</li>
                  <li>Datos de la empresa, medios, maquinaria y sistema de ejecución</li>
                </ul>
              </article>
              <article className="content-card">
                <h3>Si tu obra no tiene proyecto (Documento de Gestión Preventiva)</h3>
                <ul className="check-list">
                  <li>Descripción de los trabajos</li>
                  <li>Ubicación y plazo</li>
                  <li>Empresas y autónomos intervinientes</li>
                  <li>Medios y maquinaria (desde 180 € + IVA)</li>
                </ul>
              </article>
            </div>
          </section>

          <section className="section content-section">
            <div className="section-heading">
              <p className="eyebrow"><span />Fuentes primarias</p>
              <h2>Normativa y guías oficiales</h2>
            </div>
            <ul className="source-list">
              <li>
                <a href="https://www.boe.es/buscar/act.php?id=BOE-A-1997-22614" target="_blank" rel="noreferrer">
                  Real Decreto 1627/1997, de 24 de octubre (BOE)
                </a>
              </li>
              <li>
                <a href="https://www.insst.es/documentacion/catalogo-de-publicaciones/guia-tecnica-para-la-evaluacion-y-prevencion-de-los-riesgos-relativos-a-las-obras-de-construccion-ano-2019" target="_blank" rel="noreferrer">
                  Guía Técnica del INSST para la evaluación y prevención de los riesgos relativos a las obras de construcción
                </a>
              </li>
              <li>
                <a href="https://www.insst.es/documentacion/colecciones-tecnicas/ntp-notas-tecnicas-de-prevencion/31-serie-ntp-numeros-1066-a-1101-ano-2016/ntp-1.071-gestion-de-la-seguridad-y-salud-en-obras-sin-proyecto-i-en-un-centro-de-trabajo-con-distintas-actividades" target="_blank" rel="noreferrer">
                  NTP 1071 del INSST: gestión de la seguridad y salud en obras sin proyecto (I)
                </a>
              </li>
              <li>
                <a href="https://www.insst.es/documentacion/colecciones-tecnicas/ntp-notas-tecnicas-de-prevencion/31-serie-ntp-numeros-1066-a-1101-ano-2016/ntp-1.072-gestion-de-la-seguridad-y-salud-en-obras-sin-proyecto-ii-en-una-comunidad-de-propietarios" target="_blank" rel="noreferrer">
                  NTP 1072 del INSST: gestión de la seguridad y salud en obras sin proyecto (II)
                </a>
              </li>
            </ul>
          </section>

          <section className="section content-section">
            <div className="contact-card">
              <div>
                <p className="eyebrow"><span />Siguiente paso</p>
                <h2>¿Ya sabes qué documento necesita tu obra?</h2>
                <p>
                  Consulta el servicio de redacción de PSS y Documento de
                  Gestión Preventiva o escríbenos con la documentación de
                  partida y te confirmamos alcance, precio y plazo.
                </p>
              </div>
              <div className="contact-actions">
                <Link className="primary-button" href="/pss-y-documento-de-gestion-preventiva/">
                  Ver el servicio de redacción
                </Link>
                <a className="ghost-button" href={whatsappUrl} target="_blank" rel="noreferrer">
                  WhatsApp 607 07 39 28
                </a>
                <a className="ghost-button" href="mailto:implementandoprevencion@gmail.com">
                  implementandoprevencion@gmail.com
                </a>
              </div>
            </div>
          </section>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
