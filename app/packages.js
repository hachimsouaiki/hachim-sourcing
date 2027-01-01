import prices from './prices.json';

const details = [
  {
    id: 'quote-check', title: 'Quote Check', isNew: true, project: 'quotes',
    summary: 'Technical review of 2–3 quotes you already have.',
    fit: 'For buyers who already have 2–3 quotes and want a technical check before deciding.',
    // Hachim to supply: basis, includes and exclusions. The scope panel appears once `includes` is filled.
  },
  {
    id: 'discovery', title: 'Supplier Discovery & Comparison',
    summary: 'Up to 5 screened suppliers, compared like for like.',
    basis: 'Fixed fee for one defined sourcing brief',
    fit: 'For buyers who need a shortlist for one defined product or a closely related product family.',
    includes: [
      'Review of your drawing, specification or product brief',
      'Preparation of a supplier enquiry or RFQ brief',
      'Search and initial screening of up to 5 potential suppliers',
      'Request and organization of available quotations',
      'Like-for-like technical and commercial comparison',
      'Comparison report with key gaps and recommended next steps',
    ],
    exclusions: 'On-site audits, independent verification, laboratory testing, certification, compliance approval, negotiation, production follow-up and sample, tooling, freight, customs or other third-party costs.',
  },
  {
    id: 'coordination', title: 'Sample Coordination',
    summary: 'Sample quotations, dispatch, feedback and revisions followed up for you.',
    basis: 'Per supplier and sample round. Final fee depends on scope.',
    fit: 'For companies with a shortlisted supplier that need help coordinating samples and clarifications.',
    includes: [
      'Supplier communication and clarification of outstanding requirements',
      'Coordination of sample quotations, lead times and ordering details',
      'Follow-up on sample preparation and dispatch',
      'Coordination of customer feedback and revisions',
      'Sample-stage status summary and open-issue log',
    ],
    exclusions: 'Sample, tooling, courier, freight and import costs, independent dimensional inspection, testing, formal approval, certification and mass-production management unless separately agreed.',
  },
  {
    id: 'production', title: 'Managed Production Follow-up', project: 'production',
    summary: 'Milestones, open issues and written status reports for an active order.',
    basis: 'Per supplier, per 30-day coordination period',
    fit: 'For companies with an active order that need regular supplier communication and production updates.',
    includes: [
      'Agreed communication schedule with the supplier',
      'Follow-up on production milestones and delivery updates',
      'Tracking of open technical and commercial issues',
      'Coordination of customer and supplier clarifications',
      'Periodic written status reports and escalation of identified risks',
      'Coordination of third-party pre-shipment inspection on request',
    ],
    exclusions: 'Factory control, performance or delivery guarantees, inspection fees, testing, travel, freight forwarding, customs clearance, insurance and legal services.',
  },
];

// Prices live in prices.json. An empty price is shown as "On request".
export const packages = details.map(item => ({ ...item, price: prices[item.id] || 'On request' }));
