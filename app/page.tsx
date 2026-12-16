'use client';

import { FormEvent, useMemo, useState } from 'react';
import { SiteFooter, SiteHeader } from './components/SiteChrome';

type ServiceType = 'pss' | 'dgp';
type Urgency = 'standard' | 'urgent';

const rates = [
  { max: 60000, total: 280, label: 'Hasta 60.000 €' },
  { max: 150000, total: 390, label: 'De 60.001 a 150.000 €' },
  { max: 400000, total: 550, label: 'De 150.001 a 400.000 €' },
  { max: 1000000, total: 780, label: 'De 400.001 a 1.000.000 €' },
];

const euros = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
});

const secondaryServices = [
  ['01', 'Procedimientos de trabajo', 'Cubiertas, trabajos en altura, espacios confinados, demoliciones y tareas singulares.'],
  ['02', 'Gestión documental CAE', 'Control y validación documental en Obralia, Nalanda, Dokify y CTAIMA.'],
  ['03', 'Asesoramiento técnico PRL', 'Consultas concretas y apoyo preventivo ajustado a la realidad de la obra.'],
  ['04', 'Asistencia ante ITSS', 'Análisis técnico de requerimientos y apoyo documental ante actuaciones inspectoras.'],
];

const contactEmail = 'implementandoprevencion@gmail.com';
const contactEmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactEmail)}&su=${encodeURIComponent('Consulta sobre documentación preventiva')}`;

const faqs = [
  ['¿Quién debe firmar el Plan de Seguridad y Salud?', 'El PSS se elabora para el contratista y debe ser asumido y firmado por este antes de someterlo a aprobación. Nuestro servicio es de asistencia técnica externa para su redacción y adaptación; la implantación en obra corresponde a la empresa contratista.'],
  ['¿Qué documentación necesito enviar?', 'Para una obra con proyecto: ESS o EBSS, memoria y planos del proyecto, presupuesto o PEM, datos de la empresa y una descripción real de medios, maquinaria y sistema de ejecución. Si falta algo, lo identificamos en la revisión inicial.'],
  ['¿Qué ocurre si la obra no tiene proyecto?', 'No corresponde elaborar un PSS en los términos del RD 1627/1997. En ese caso planteamos un Documento de Gestión Preventiva de la Obra, específico y práctico, para planificar, organizar, coordinar y controlar los trabajos.'],
  ['¿Se incluyen las observaciones del Coordinador de Seguridad y Salud?', 'Sí. Se incluye una ronda de subsanación o adaptación sin coste adicional cuando las observaciones estén motivadas y se mantenga el alcance inicial de la obra.'],
  ['¿Puedo pedirlo con urgencia?', 'Sí. El plazo estándar es de 3 a 5 días laborables desde que la documentación está completa. La modalidad urgente de 24 a 48 horas está sujeta a disponibilidad y lleva un suplemento desde el 30%.'],
];

export default function Home() {
  const [service, setService] = useState<ServiceType>('pss');
  const [requestService, setRequestService] = useState<ServiceType>('pss');
  const [urgency, setUrgency] = useState<Urgency>('standard');
  const [pem, setPem] = useState(60000);

  const pricing = useMemo(() => {
    const rate = service === 'dgp' ? { total: 180, label: 'Tarifa fija de referencia' } : rates.find((item) => pem <= item.max);
    if (!rate) return null;
    const total = urgency === 'urgent' ? Math.ceil((rate.total * 1.3) / 5) * 5 : rate.total;
    return { base: rate.total, total, label: rate.label };
  }, [pem, service, urgency]);

  function handleLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      'Hola Ulises. Quiero solicitar una revisión inicial para documentación preventiva de obra.',
      '',
      `Nombre: ${data.get('name')}`,
      `Empresa: ${data.get('company')}`,
      `Email: ${data.get('email')}`,
      `Teléfono: ${data.get('phone')}`,
      `Provincia: ${data.get('province')}`,
      `Servicio: ${requestService === 'pss' ? 'PSS — obra con proyecto' : 'Documento de Gestión Preventiva — obra sin proyecto'}`,
      requestService === 'pss' ? `PEM aproximado: ${euros.format(pem)}` : '',
      `Plazo: ${urgency === 'urgent' ? 'Urgente 24–48 h' : 'Estándar 3–5 días laborables'}`,
      `Resumen: ${data.get('summary')}`,
    ].filter(Boolean).join('\n');

    const whatsappUrl = `https://wa.me/34607073928?text=${encodeURIComponent(message)}`;
    const popup = window.open('about:blank', '_blank');

    if (popup) {
      popup.opener = null;
      popup.location.href = whatsappUrl;
    } else {
      window.location.assign(whatsappUrl);
    }
  }

  return (
    <>
      <SiteHeader home />
      <main>
      <section className="hero" id="inicio">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-copy reveal">
          <p className="eyebrow"><span /> Documentación preventiva para obras en España</p>
          <h1>Tu Plan de Seguridad y Salud, <em>bien planteado desde el inicio.</em></h1>
          <p className="hero-lead">Redacción técnica de PSS y Documentos de Gestión Preventiva con un proceso claro, precio conocido y revisión profesional de cada obra.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#calculadora">Calcular mi tarifa <span>→</span></a>
            <a className="button button-ghost" href="#como-funciona">Ver cómo funciona</a>
          </div>
          <div className="credentials">
            <span className="credential-seal">CSS</span>
            <p><strong>Ulises Guerra Requejo</strong><br />Más de 30 años de experiencia en todo tipo de obras de construcción</p>
          </div>
        </div>

        <aside className="calculator-card reveal-delay" id="calculadora" aria-labelledby="calculator-title">
          <div className="calculator-topline">
            <p className="kicker">CALCULADORA DE TARIFA</p>
            <span className="live-pill"><i /> Orientativa</span>
          </div>
          <h2 id="calculator-title">¿Tu obra tiene proyecto?</h2>
          <div className="segmented" role="group" aria-label="Tipo de obra">
            <button type="button" className={service === 'pss' ? 'active' : ''} onClick={() => setService('pss')} aria-pressed={service === 'pss'}>Sí, con proyecto</button>
            <button type="button" className={service === 'dgp' ? 'active' : ''} onClick={() => setService('dgp')} aria-pressed={service === 'dgp'}>No, sin proyecto</button>
          </div>

          {service === 'pss' ? (
            <div className="pem-control">
              <label htmlFor="pem-range">Presupuesto de Ejecución Material (PEM)</label>
              <output className="pem-value" htmlFor="pem-range">{euros.format(pem)}</output>
              <input id="pem-range" className="range" type="range" min="10000" max="1200000" step="5000" value={pem} onChange={(event) => setPem(Number(event.target.value))} />
              <div className="range-labels"><span>10.000 €</span><span>1.200.000 €+</span></div>
            </div>
          ) : (
            <div className="dgp-description">
              <span>DOCUMENTO DE GESTIÓN PREVENTIVA</span>
              <p>Tarifa cerrada para una obra sin proyecto de alcance ordinario, sujeta a revisión inicial.</p>
            </div>
          )}

          <div className="urgency-row" role="group" aria-label="Plazo de entrega">
            <button type="button" className={urgency === 'standard' ? 'active' : ''} onClick={() => setUrgency('standard')} aria-pressed={urgency === 'standard'}><strong>Estándar</strong><small>3–5 días laborables</small></button>
            <button type="button" className={urgency === 'urgent' ? 'active' : ''} onClick={() => setUrgency('urgent')} aria-pressed={urgency === 'urgent'}><strong>Urgente</strong><small>24–48 h · desde +30%</small></button>
          </div>

          <div className="quote-box">
            {pricing ? (
              <>
                <div><span>Tarifa estimada</span><strong>{euros.format(pricing.total)} <small>+ IVA</small></strong></div>
                <div><span>{service === 'pss' ? 'Anticipo para comenzar' : 'Pago al solicitar'}</span><strong>{euros.format(service === 'pss' ? pricing.total / 2 : pricing.total)} <small>+ IVA</small></strong></div>
              </>
            ) : (
              <div className="custom-quote"><span>PEM superior a 1.000.000 €</span><strong>Presupuesto a medida</strong></div>
            )}
          </div>
          <a className="button button-dark" href="#solicitud" onClick={() => setRequestService(service)}>Solicitar revisión inicial <span>→</span></a>
          <p className="calculator-note">Tarifa de referencia. Se confirma tras revisar el alcance y la documentación.</p>
        </aside>
      </section>

      <section className="trust-strip" aria-label="Ventajas principales">
        <p><strong>03–05</strong><span>días laborables<br />plazo estándar</span></p>
        <p><strong>01</strong><span>adaptación incluida<br />ante el CSS</span></p>
        <p><strong>100%</strong><span>proceso digital<br />y trazable</span></p>
        <p className="regulation"><span>Marco de referencia</span><strong>RD 1627/1997</strong></p>
      </section>

      <section className="services-section section" id="servicios">
        <div className="section-heading">
          <p className="eyebrow"><span /> El documento correcto para cada obra</p>
          <h2>Primero distinguimos el régimen. <em>Después redactamos.</em></h2>
          <p>No se trata de cambiar la portada de un modelo. La documentación debe responder al proyecto, al sistema de ejecución y a los medios reales del contratista.</p>
        </div>
        <div className="service-pair">
          <article className="service-feature featured">
            <div className="service-index">01</div>
            <div className="service-label">OBRAS CON PROYECTO</div>
            <h3>Plan de Seguridad y Salud</h3>
            <p>Desarrollo específico del ESS o EBSS conforme al sistema de ejecución previsto por el contratista.</p>
            <ul>
              <li>Análisis del proyecto y del ESS/EBSS</li>
              <li>Unidades de obra, riesgos y medidas concretas</li>
              <li>Maquinaria, medios auxiliares y organización preventiva</li>
              <li>Una ronda de adaptación motivada ante el CSS</li>
            </ul>
            <a href="#calculadora">Calcular según PEM <span>→</span></a>
            <a href="/pss-y-documento-de-gestion-preventiva/">Ver el servicio completo</a>
          </article>
          <article className="service-feature">
            <div className="service-index">02</div>
            <div className="service-label">OBRAS SIN PROYECTO</div>
            <h3>Documento de Gestión Preventiva</h3>
            <p>Documento práctico para planificar, organizar, coordinar y controlar los trabajos cuando no existe ESS o EBSS.</p>
            <ul>
              <li>Procedimientos ajustados a los trabajos reales</li>
              <li>Coordinación con subcontratas y autónomos</li>
              <li>Medios de protección y recursos necesarios</li>
              <li>Tarifa fija desde 180 € + IVA</li>
            </ul>
            <a href="/pss-y-documento-de-gestion-preventiva/">Ver el servicio completo</a>
            <button type="button" onClick={() => { setService('dgp'); document.querySelector('#calculadora')?.scrollIntoView(); }}>Ver tarifa cerrada <span>→</span></button>
          </article>
        </div>
      </section>

      <section className="included-section">
        <div className="included-copy">
          <p className="eyebrow light"><span /> Qué incluye el servicio</p>
          <h2>Un documento que se puede <em>explicar, aplicar y revisar.</em></h2>
          <p>La redacción se apoya en la información real de la obra. Si los datos recibidos son insuficientes o contradictorios, se identifican antes de cerrar el documento.</p>
          <a className="text-link" href="#solicitud">Cuéntame qué vas a ejecutar <span>→</span></a>
        </div>
        <div className="included-list">
          {[
            ['A', 'Revisión técnica inicial', 'Comprobación del proyecto, ESS/EBSS y alcance efectivo de los trabajos.'],
            ['B', 'Redacción específica', 'Procedimientos, riesgos, medidas, equipos y organización adaptados a la obra.'],
            ['C', 'Entrega editable y trazable', 'Borrador preparado para revisión y, en el PSS, firma y tramitación por el contratista; en el DGP, supervisión por cuenta del promotor.'],
            ['D', 'Adaptación incluida', 'Una ronda de subsanación ante observaciones motivadas del CSS.'],
          ].map(([letter, title, copy]) => (
            <article key={letter}><span>{letter}</span><div><h3>{title}</h3><p>{copy}</p></div></article>
          ))}
        </div>
      </section>

      <section className="process-section section" id="como-funciona">
        <div className="section-heading compact">
          <p className="eyebrow"><span /> Proceso de contratación</p>
          <h2>De la documentación de obra <em>al borrador final.</em></h2>
        </div>
        <ol className="process-grid">
          <li><span>01</span><h3>Define la obra</h3><p>Indica si existe proyecto, el PEM, el plazo y los trabajos principales.</p></li>
          <li><span>02</span><h3>Revisión inicial</h3><p>Comprobamos la documentación y confirmamos alcance, tarifa y fecha de entrega.</p></li>
          <li><span>03</span><h3>Anticipo y redacción</h3><p>En PSS se abona el 50% para comenzar; en obras sin proyecto, el 100%.</p></li>
          <li><span>04</span><h3>Entrega y adaptación</h3><p>Recibes el borrador listo para revisión y, según el documento, firma y aprobación del PSS o supervisión del DGP por cuenta del promotor.</p></li>
        </ol>
      </section>

      <section className="profile-section" id="profesional">
        <div className="profile-visual" aria-hidden="true">
          <div className="blueprint-lines" />
          <div className="profile-logo-plate"><span className="profile-logo-asset" /></div>
          <span>SEGURIDAD Y SALUD<br />EN OBRA</span>
        </div>
        <div className="profile-copy">
          <p className="eyebrow light"><span /> Criterio técnico detrás de cada documento</p>
          <h2>Redactado por un técnico que <em>conoce la obra.</em></h2>
          <p className="profile-lead">Ulises Guerra Requejo, Coordinador de Seguridad y Salud, Nº de registro 11/35.</p>
          <p>Más de 30 años de experiencia en todo tipo de obras de construcción, desde obra civil e infraestructuras hidráulicas hasta complejos industriales, edificación residencial y equipamientos dotacionales.</p>
          <p className="profile-principle"><strong>Asesoramiento técnico de alta calidad.</strong><span>Cada criterio y recomendación se fundamenta y justifica en la normativa vigente aplicable.</span></p>
          <div className="experience-tags"><span>Obra civil</span><span>Industria</span><span>Hidráulica</span><span>Edificación</span></div>
          <div className="profile-sign"><strong>Ulises Guerra Requejo</strong><small>Implementando Prevención</small></div>
        </div>
      </section>

      <section className="secondary-section section">
        <div className="section-heading row-heading">
          <div><p className="eyebrow"><span /> Apoyo preventivo adicional</p><h2>Cuando la obra necesita <em>algo más.</em></h2></div>
          <p>Servicios complementarios para resolver necesidades técnicas concretas sin perder el foco operativo.</p>
        </div>
        <div className="secondary-grid">
          {secondaryServices.map(([number, title, copy]) => (
            <article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p><a href="#solicitud" aria-label={`Consultar sobre ${title}`}>Consultar →</a></article>
          ))}
        </div>
      </section>

      <section className="request-section" id="solicitud">
        <div className="request-copy">
          <p className="eyebrow light"><span /> Revisión inicial</p>
          <h2>Cuéntame lo esencial. <em>Te diré qué falta.</em></h2>
          <p>Completa estos datos para preparar una consulta estructurada por WhatsApp. La documentación técnica se solicita después por un canal específico.</p>
          <div className="contact-details">
            <a href="tel:+34607073928"><span>Teléfono / WhatsApp</span><strong>607 07 39 28</strong></a>
            <a href={contactEmailUrl} target="_blank" rel="noreferrer" aria-label={`Escribir un correo a ${contactEmail}`}><span>Correo</span><strong>{contactEmail}</strong></a>
          </div>
        </div>
        <form className="lead-form" onSubmit={handleLead}>
          <div className="form-grid">
            <label>Nombre y apellidos<input name="name" required autoComplete="name" placeholder="Tu nombre" /></label>
            <label>Empresa<input name="company" required autoComplete="organization" placeholder="Razón social" /></label>
            <label>Correo electrónico<input name="email" type="email" required autoComplete="email" placeholder="nombre@empresa.es" /></label>
            <label>Teléfono<input name="phone" type="tel" required autoComplete="tel" placeholder="600 000 000" /></label>
            <label>Provincia de la obra<input name="province" required placeholder="Provincia" /></label>
            <label>Tipo de documentación<select name="service" value={requestService} onChange={(event) => setRequestService(event.target.value as ServiceType)}><option value="pss">PSS — obra con proyecto</option><option value="dgp">DGP — obra sin proyecto</option></select></label>
          </div>
          <label>Resumen de los trabajos<textarea name="summary" required rows={4} placeholder="Describe brevemente qué se va a ejecutar, medios principales y fecha prevista de inicio." /></label>
          <label className="consent"><input name="privacy" type="checkbox" value="accepted" required /> <span>He leído la <a href="/privacidad" target="_blank" rel="noreferrer">Política de privacidad</a> y solicito que estos datos se utilicen para atender mi consulta profesional.</span></label>
          <button className="button button-accent" type="submit">Preparar consulta por WhatsApp <span>→</span></button>
          <p className="form-note">No se realiza ningún pago desde este formulario. La tarifa se confirma previamente.</p>
        </form>
      </section>

      <section className="faq-section section" id="preguntas">
        <div className="section-heading compact"><p className="eyebrow"><span /> Preguntas habituales</p><h2>Antes de <em>empezar.</em></h2></div>
        <div className="faq-list">
          {faqs.map(([question, answer], index) => (
            <details key={question} open={index === 0}><summary><span>{String(index + 1).padStart(2, '0')}</span>{question}<i aria-hidden="true">+</i></summary><p>{answer}</p></details>
          ))}
        </div>
        <p><a href="/guias/pss-o-documento-de-gestion-preventiva/">Guía comparativa: PSS o DGP</a></p>
      </section>

      <section className="legal-note">
        <span className="legal-mark">i</span>
        <div><strong>Delimitación del servicio técnico</strong><p>La asistencia externa a la redacción no sustituye las obligaciones de cada interviniente. En obras con proyecto, el contratista asume y firma el PSS y lo somete a la aprobación del coordinador de seguridad y salud, o de la dirección facultativa cuando no sea necesaria su designación. En obras sin proyecto, el Documento de Gestión Preventiva se supervisa por cuenta del promotor a través del técnico competente designado; si intervienen varias empresas o autónomos, el coordinador de seguridad y salud comprueba su idoneidad y le da el visto bueno. Las empresas que ejecutan los trabajos deben aportar información veraz e implantar efectivamente las medidas en obra.</p></div>
        <div className="legal-links"><a href="https://www.boe.es/eli/es/rd/1997/10/24/1627" target="_blank" rel="noreferrer">RD 1627/1997 ↗</a><a href="https://www.insst.es/materias/sectores-de-actividad/construccion/faq" target="_blank" rel="noreferrer">Criterios INSST ↗</a></div>
      </section>

      </main>
      <SiteFooter />
      <a className="whatsapp-float" href="https://wa.me/34607073928?text=Hola%20Ulises.%20Necesito%20asesoramiento%20sobre%20documentaci%C3%B3n%20preventiva%20de%20una%20obra." target="_blank" rel="noreferrer" aria-label="Consultar por WhatsApp"><span>WA</span><strong>¿Es urgente?</strong><small>Escríbeme por WhatsApp</small></a>
    </>
  );
}
