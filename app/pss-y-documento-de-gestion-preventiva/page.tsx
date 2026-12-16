import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "../components/SiteChrome";

const pageUrl =
  "https://www.implementandoprevencion.es/pss-y-documento-de-gestion-preventiva/";

export const metadata: Metadata = {
  title: {
    absolute:
      "Plan de Seguridad y Salud y Documento de Gestión Preventiva | Implementando Prevención",
  },
  description:
    "Redacción específica del Plan de Seguridad y Salud en obras con proyecto y del Documento de Gestión Preventiva en obras sin proyecto. Entrega editable, plazo estándar de 3 a 5 días laborables.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title:
      "Plan de Seguridad y Salud y Documento de Gestión Preventiva | Implementando Prevención",
    description:
      "PSS que desarrolla el ESS/EBSS en obras con proyecto y Documento de Gestión Preventiva en obras sin proyecto, adaptados a tus medios y sistema de ejecución.",
    url: pageUrl,
    type: "website",
  },
};

const faqs = [
  {
    question: "¿Qué documento necesita mi obra, PSS o Documento de Gestión Preventiva?",
    answer:
      "Depende de si la obra tiene proyecto. Con proyecto, el contratista elabora el Plan de Seguridad y Salud desarrollando el Estudio o Estudio Básico de Seguridad y Salud. Sin proyecto, se prepara un Documento de Gestión Preventiva para planificar, organizar, coordinar y controlar los trabajos. En la guía comparativa explicamos la diferencia con detalle.",
  },
  {
    question: "¿Cuánto cuesta cada documento?",
    answer:
      "El Documento de Gestión Preventiva para obras sin proyecto parte de 180 € + IVA. El Plan de Seguridad y Salud se presupuesta según el PEM de la obra, una vez revisada la documentación de partida.",
  },
  {
    question: "¿Qué plazo de entrega tenéis?",
    answer:
      "El plazo estándar es de 3 a 5 días laborables desde que la documentación está completa. Si lo necesitas antes, la urgencia de 24 a 48 horas está sujeta a disponibilidad y lleva un suplemento desde el 30 %.",
  },
  {
    question: "¿La redacción externa incluye la aprobación y la implantación?",
    answer:
      "No. La redacción externa no incluye la aprobación ni la implantación. En obras con proyecto, el PSS lo asume y firma el contratista y se somete a la aprobación del coordinador de seguridad y salud, o de la dirección facultativa cuando no sea necesaria su designación. En obras sin proyecto, el Documento de Gestión Preventiva se supervisa por cuenta del promotor a través del técnico competente designado; si intervienen varias empresas o autónomos, el coordinador de seguridad y salud comprueba su idoneidad y le da el visto bueno. La implantación de las medidas corresponde siempre a las empresas que ejecutan los trabajos.",
  },
  {
    question: "¿Qué pasa si el coordinador pide cambios en el PSS?",
    answer:
      "Incluimos una adaptación motivada ante el Coordinador de Seguridad y Salud, a partir de las observaciones que nos traslades y de la información de la obra.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Plan de Seguridad y Salud y Documento de Gestión Preventiva",
      serviceType:
        "Redacción del Plan de Seguridad y Salud y del Documento de Gestión Preventiva",
      url: pageUrl,
      areaServed: { "@type": "Country", name: "España" },
      provider: {
        "@type": "Organization",
        name: "Implementando Prevención",
        url: "https://www.implementandoprevencion.es/",
        email: "implementandoprevencion@gmail.com",
        telephone: "+34607073928",
      },
      offers: [
        {
          "@type": "Offer",
          name: "Documento de Gestión Preventiva para obra sin proyecto",
          description: "Precio desde 180 € + IVA, según los trabajos reales.",
          price: "180",
          priceCurrency: "EUR",
          url: pageUrl,
        },
        {
          "@type": "Offer",
          name: "Plan de Seguridad y Salud para obra con proyecto",
          description: "Precio según el PEM de la obra.",
          url: pageUrl,
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ],
};

const whatsappUrl =
  "https://wa.me/34607073928?text=Hola%2C%20quiero%20pedir%20presupuesto%20para%20un%20PSS%20o%20un%20Documento%20de%20Gesti%C3%B3n%20Preventiva.";

export default function PssDgpServicePage() {
  return (
    <>
      <SiteHeader />
      <main className="content-page">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <section className="section content-hero">
          <p className="eyebrow"><span />Servicio de redacción técnica</p>
          <h1>PSS y Documento de Gestión Preventiva, según el régimen de tu obra</h1>
          <p className="content-lead">
            Si tu obra tiene proyecto, redactamos el Plan de Seguridad y Salud
            (PSS) que desarrolla el Estudio o Estudio Básico de Seguridad y
            Salud (ESS/EBSS). Si no tiene proyecto, preparamos el Documento de
            Gestión Preventiva para planificar, organizar, coordinar y
            controlar los trabajos. En ambos casos, un documento específico de
            tu obra, no una plantilla genérica.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href={whatsappUrl} target="_blank" rel="noreferrer">
              Pedir presupuesto por WhatsApp
            </a>
            <Link className="ghost-button" href="/guias/pss-o-documento-de-gestion-preventiva/">
              ¿Cuál necesita mi obra?
            </Link>
          </div>
        </section>

        <section className="section content-section">
          <div className="content-grid">
            <article className="content-card">
              <p className="eyebrow"><span />Obra con proyecto</p>
              <h2>Plan de Seguridad y Salud (PSS)</h2>
              <p>
                Analizamos el proyecto y el ESS/EBSS y desarrollamos el PSS por
                unidades de obra, con los riesgos y las medidas concretas de
                cada fase, la maquinaria y los medios auxiliares que vas a
                utilizar y la organización preventiva de la obra.
              </p>
              <ul className="check-list">
                <li>Análisis del proyecto y del ESS/EBSS</li>
                <li>Riesgos y medidas por unidades de obra</li>
                <li>Maquinaria, medios auxiliares y sistema de ejecución</li>
                <li>Organización preventiva y coordinación en obra</li>
                <li>Una adaptación motivada ante el Coordinador de Seguridad y Salud (CSS)</li>
              </ul>
              <p className="content-price">Precio según PEM</p>
            </article>
            <article className="content-card">
              <p className="eyebrow"><span />Obra sin proyecto</p>
              <h2>Documento de Gestión Preventiva</h2>
              <p>
                Cuando no hay proyecto no hay PSS que desarrollar: el documento
                adecuado es el de gestión preventiva, construido a partir de
                los trabajos reales que se van a ejecutar.
              </p>
              <ul className="check-list">
                <li>Procedimientos según los trabajos reales</li>
                <li>Coordinación con subcontratas y autónomos</li>
                <li>Medios de protección colectiva e individual</li>
                <li>Recursos necesarios para ejecutar con seguridad</li>
              </ul>
              <p className="content-price">Desde 180 € + IVA</p>
            </article>
          </div>
        </section>

        <section className="section content-section">
          <div className="section-heading">
            <p className="eyebrow"><span />Qué incluye</p>
            <h2>Qué incluye el servicio</h2>
          </div>
          <div className="content-grid content-grid-four">
            <article className="content-card">
              <h3>Revisión técnica inicial</h3>
              <p>Revisamos la documentación de partida antes de presupuestar y redactar.</p>
            </article>
            <article className="content-card">
              <h3>Redacción específica</h3>
              <p>Documento adaptado a tus medios, maquinaria y sistema de ejecución.</p>
            </article>
            <article className="content-card">
              <h3>Entrega editable y trazable</h3>
              <p>Recibes el documento en formato editable: el PSS, listo para que el contratista lo asuma y firme; el DGP, listo para su supervisión por cuenta del promotor.</p>
            </article>
            <article className="content-card">
              <h3>Una adaptación incluida</h3>
              <p>Una adaptación motivada ante el CSS o ante las observaciones que recibas.</p>
            </article>
          </div>
        </section>

        <section className="section content-section">
          <div className="section-heading">
            <p className="eyebrow"><span />Proceso y plazos</p>
            <h2>Cómo trabajamos</h2>
          </div>
          <ol className="steps-grid">
            <li className="content-card">
              <h3>1. Definir la obra</h3>
              <p>Nos cuentas si la obra tiene proyecto y qué trabajos se van a ejecutar.</p>
            </li>
            <li className="content-card">
              <h3>2. Revisión inicial</h3>
              <p>Revisamos la documentación y te confirmamos alcance, precio y plazo.</p>
            </li>
            <li className="content-card">
              <h3>3. Anticipo y redacción</h3>
              <p>
                Para comenzar: 50 % de anticipo en el PSS y 100 % en el
                Documento de Gestión Preventiva de obra sin proyecto.
              </p>
            </li>
            <li className="content-card">
              <h3>4. Entrega y adaptación</h3>
              <p>Entrega editable y una adaptación incluida ante las observaciones.</p>
            </li>
          </ol>
          <p className="content-note">
            Plazo estándar: 3–5 días laborables desde que la documentación está
            completa. Urgencia de 24–48 horas sujeta a disponibilidad, con un
            suplemento desde el 30 %.
          </p>
        </section>

        <section className="section content-section">
          <div className="section-heading">
            <p className="eyebrow"><span />Documentación</p>
            <h2>Qué debes enviarnos</h2>
          </div>
          <div className="content-grid">
            <article className="content-card">
              <h3>Obra con proyecto (PSS)</h3>
              <ul className="check-list">
                <li>ESS o EBSS</li>
                <li>Memoria y planos del proyecto</li>
                <li>Presupuesto o PEM</li>
                <li>Datos de la empresa contratista</li>
                <li>Medios, maquinaria y sistema de ejecución</li>
              </ul>
            </article>
            <article className="content-card">
              <h3>Obra sin proyecto (Documento de Gestión Preventiva)</h3>
              <ul className="check-list">
                <li>Descripción de los trabajos</li>
                <li>Ubicación de la obra</li>
                <li>Plazo previsto</li>
                <li>Empresas y autónomos intervinientes</li>
                <li>Medios y maquinaria que se utilizarán</li>
              </ul>
            </article>
          </div>
        </section>

        <section className="section content-section">
          <div className="content-callout">
            <h2>Delimitación del servicio</h2>
            <p>
              Somos asistencia técnica externa de redacción. En obras con proyecto, el contratista asume y firma el PSS y lo somete a la aprobación del coordinador de seguridad y salud, o de la dirección facultativa cuando no sea necesaria su designación.
              En obras sin proyecto, el Documento de Gestión Preventiva se supervisa por cuenta del promotor a través del técnico competente designado; si intervienen varias empresas o autónomos, el coordinador de seguridad y salud comprueba su idoneidad y le da el visto bueno.
              En ambos casos, las empresas que ejecutan los trabajos deben aportar información veraz e implantar las medidas previstas.
              
            </p>
          </div>
        </section>

        <section className="section content-section">
          <div className="section-heading">
            <p className="eyebrow"><span />Preguntas frecuentes</p>
            <h2>Antes de pedir presupuesto</h2>
          </div>
          <div className="faq-list">
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
          <p className="content-note">
            Si aún no tienes claro qué documento corresponde a tu obra, lee la{" "}
            <Link href="/guias/pss-o-documento-de-gestion-preventiva/">
              guía comparativa PSS o Documento de Gestión Preventiva
            </Link>
            .
          </p>
        </section>

        <section className="section content-section">
          <div className="contact-card">
            <div>
              <p className="eyebrow"><span />Pedir presupuesto</p>
              <h2>Cuéntanos tu obra y te decimos qué documento necesitas</h2>
              <p>
                Escríbenos por WhatsApp, llámanos o envíanos un correo con la
                documentación de partida.
              </p>
            </div>
            <div className="contact-actions">
              <a className="primary-button" href={whatsappUrl} target="_blank" rel="noreferrer">
                WhatsApp 607 07 39 28
              </a>
              <a className="ghost-button" href="tel:+34607073928">
                Llamar al 607 07 39 28
              </a>
              <a className="ghost-button" href="mailto:implementandoprevencion@gmail.com">
                implementandoprevencion@gmail.com
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
