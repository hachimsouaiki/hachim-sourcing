import Icon from "../line-icon";

// Hidden for now: not linked from the site, left out of sitemap.js and set to noindex.
export const metadata = {
  title: 'Industrial Machinery Sourcing | Hachim Souaiki',
  alternates: { canonical: '/machinery/' },
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <main id="main" className="machinery-page">
      <section className="section container">
        <div className="intro">
          <p className="eyebrow">Services</p>
          <h1>Industrial Machinery Sourcing</h1>
        </div>
        <div className="grid-3 grid-2 service-grid">
          <article id="machinery" className="card service" data-reveal="true">
            <div className="service-media">
              <img src="/images/spindle.webp" alt="Close-up of a CNC machine spindle" width="1200" height="800" loading="lazy" decoding="async"/>
            </div>
            <div className="service-body">
              <div className="service-head"><span className="chip-icon"><Icon name="monitor"/></span></div>
              <h2 className="sr-only">Service scope</h2>
              <p className="service-intro">For companies planning to buy CNC machines, production or automation equipment from Chinese manufacturers.</p>
              <ul className="ticks">
                <li><Icon name="check"/>CNC machines</li>
                <li><Icon name="check"/>Production equipment and industrial machinery</li>
                <li><Icon name="check"/>Automation equipment</li>
                <li><Icon name="check"/>Selected manufacturing equipment</li>
              </ul>
              <div className="deliverables">
                <p className="micro">Deliverables</p>
                <ul>
                  <li>Machine specification comparison</li>
                  <li>Manufacturer and supplier research</li>
                  <li>Technical documentation review</li>
                  <li>Warranty and after-sales comparison</li>
                  <li>Coordination of machine verification and acceptance testing where agreed</li>
                </ul>
              </div>
              <p className="fineprint">Fixed fee · Based on the machine and scope</p>
              <a className="btn btn-outline" href="/contact/?project=equipment">Discuss this service <Icon name="arrow-right"/></a>
            </div>
          </article>
          <div className="panel" data-reveal="true">
            <p className="panel-title"><span className="chip-icon small"><Icon name="monitor"/></span>What we evaluate</p>
            <ul className="rows">
              <li><Icon name="check"/>Technical specifications</li>
              <li><Icon name="check"/>Machine structure and components</li>
              <li><Icon name="check"/>Spindle, motors and control systems</li>
              <li><Icon name="check"/>Positioning accuracy and repeatability</li>
              <li><Icon name="check"/>Performance and acceptance testing</li>
              <li><Icon name="check"/>Electrical and safety documentation</li>
              <li><Icon name="check"/>Warranty and spare parts availability</li>
            </ul>
          </div>
        </div>
        <div className="faq-list machinery-faq">
          <details>
            <summary>Can you compare industrial machinery from different Chinese manufacturers?<span className="faq-sign" aria-hidden="true"></span></summary>
            <p>Yes. I compare machine specifications, components, documentation, warranty and after-sales terms from different manufacturers, and highlight the differences and the information still to confirm. The purchasing decision remains yours.</p>
          </details>
        </div>
      </section>
    </main>
  );
}
