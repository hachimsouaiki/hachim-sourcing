import Icon from "./line-icon";
import BuyerOnly from './buyer-only';
import { packages } from './packages';

const extras = [
  ['Additional supplier screening', 'Each supplier beyond the package scope.'],
  ['On-site factory visit or audit coordination', 'Availability, travel and audit scope are confirmed before booking.'],
  ['Independent inspection coordination', 'The inspection provider’s fee is paid separately.'],
  ['Additional sample round', 'Extra sample iterations or additional suppliers.'],
];

export default function ServicePackages() {
  return (
    <section id="pricing" className="section container">
      <div className="section-intro">
        <p className="eyebrow">CHINA INDUSTRIAL SOURCING</p>
        <h1>Services & pricing</h1>
        <p className="intro-copy">Choose support for the stage you’re at, from checking quotes you already have to following up on production.</p>
        <BuyerOnly/>
      </div>
      <div className="guide-table package-table" tabIndex={0} role="region" aria-label="Package comparison">
        <table>
          <thead><tr><th scope="col">Package</th><th scope="col">What you get</th><th scope="col">Price</th></tr></thead>
          <tbody>{packages.map(({ id, title, summary, price, isNew }) => (
            <tr key={id}>
              <th scope="row"><a href={`#${id}`}>{title}</a>{isNew && <span className="tag tag-new">New</span>}</th>
              <td>{summary}</td>
              <td className="package-table-price">{price}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
      <div className="package-grid">
        {packages.map(({ id, title, price, basis, fit, includes, exclusions, project, isNew }) => (
          <article className="package-card" id={id} key={id}>
            <header className="package-header">
              <h2>{title}{isNew && <span className="tag tag-new">New</span>}</h2>
              <div className="package-rate">
                <p className="package-price">{price}</p>
              </div>
              <p className="package-fit">{fit}</p>
            </header>
            {includes ? (
              <details className="package-scope">
                <summary>See service scope <Icon name="arrow-right"/></summary>
                <div className="package-content">
                <p className="package-basis">{basis}</p>
                <h3>What’s included</h3>
                <ul className="package-inclusions" role="list">
                  {includes.map(item => <li key={item}><Icon name="check"/>{item}</li>)}
                </ul>
                <h3>Outside this package</h3>
                <p>{exclusions}</p>
                <a className="btn btn-ghost" href={project ? `/contact/?project=${project}` : '/contact/'} aria-label={`Discuss ${title}`}>
                  Discuss this package <Icon name="arrow-up-right"/>
                </a>
                </div>
              </details>
            ) : (
              <a className="text-link" href={`/contact/?project=${project}`}>Discuss this package <Icon name="arrow-right"/></a>
            )}
          </article>
        ))}
      </div>
      <div className="package-notes">
        <h2>Optional services</h2>
        <p>Optional services are quoted separately.</p>
        <dl>{extras.map(([title, detail]) => <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>)}</dl>
        <h2>Scope and fees</h2>
        <ul>
          <li>Prices are launch prices in EUR. Your written proposal confirms deliverables, timing, assumptions and payment terms before work starts.</li>
          <li>Supplier quotations, samples, tooling, shipping, duties, taxes, travel, independent inspections, laboratory tests and certification costs are separate unless expressly included.</li>
          <li>Hachim provides sourcing support and coordination. Manufacturing, factory control, certification and legal advice fall outside that scope. Supplier performance and product conformity are the supplier’s responsibility.</li>
          <li>You retain final supplier selection, technical acceptance and purchasing decisions.</li>
        </ul>
      </div>
    </section>
  );
}
