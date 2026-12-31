import Link from 'next/link';

export const metadata = {
  title: 'ISO Consultant UK — Anacruses Associates Ltd',
  description: 'Expert ISO consultancy for UK businesses. CQI/IRCA and TRECCERT certified Lead Auditor with 20+ years experience. ISO 9001, 14001, 27001, 45001 and 42001.',
};

const services = [
  { std: 'ISO 9001', title: 'Quality Management', desc: 'The foundation of supply chain compliance. Required by most large buyers and public sector contracts. 2026 edition now published.', href: '/services/iso-9001', icon: '✓' },
  { std: 'ISO 14001', title: 'Environmental Management', desc: 'Demonstrate your environmental responsibility and win contracts where sustainability is assessed. 2026 edition now published.', href: '/services/iso-14001', icon: '🌿' },
  { std: 'ISO 27001', title: 'Information Security', desc: 'Mandatory in IT, finance and healthcare supply chains. Protect your data and prove it to clients.', href: '/services/iso-27001', icon: '🔒' },
  { std: 'ISO 45001', title: 'Health & Safety', desc: 'The international replacement for OHSAS 18001. Required by construction, engineering and facilities sectors.', href: '/services/iso-45001', icon: '⚠' },
  { std: 'ISO 42001', title: 'Artificial Intelligence', desc: 'The new frontier. Build trust in your AI systems with the world\'s first international AI management standard.', href: '/services/iso-42001', icon: '🤖' },
  { std: 'UKAS Lab', title: 'Laboratory Accreditation', desc: 'ISO 17025 accreditation for testing and calibration laboratories. A specialist area few consultants cover.', href: '/services/ukas-laboratory', icon: '🔬' },
];

const credentials = [
  '20+ years\' experience',
  'CQI & TRECCERT certified Lead Auditor',
  'Lead Auditor — ISO 9001 · 14001 · 27001 · 45001 · 42001',
  'UKAS accreditation support',
];

const process = [
  {
    num: '1',
    title: 'Gap Analysis',
    desc: 'We assess where your business currently stands against the standard\'s requirements — identifying what\'s already in place, what needs building, and what the realistic path to certification looks like.',
  },
  {
    num: '2',
    title: 'Documentation',
    desc: 'We build the policies, procedures and records the standard requires — written for your business, not copied from a generic template. Everything is practical and proportionate to your size and sector.',
  },
  {
    num: '3',
    title: 'Training',
    desc: 'Your team needs to understand the system and own it. We train the people responsible for day-to-day compliance so the management system works after we leave, not just on audit day.',
  },
  {
    num: '4',
    title: 'Internal Audit',
    desc: 'Before your certification body visits, we conduct a full internal audit — finding and fixing any gaps so there are no surprises at Stage 2. Good preparation here makes all the difference.',
  },
  {
    num: '5',
    title: 'Certification',
    desc: 'We support you through Stage 1 and Stage 2 audits with your chosen UKAS-accredited certification body, and help you respond to any findings along the way.',
  },
];

const faqs = [
  {
    q: 'Can we integrate multiple standards at once, or do we have to do them one at a time?',
    a: 'There is no hard and fast rule. If one standard is being driven by a contract or a deadline, start there. However, if you are planning to certify to ISO 9001, 14001 and 45001, it is often more efficient to tackle them together — the Annex SL structure they share means a lot of the documentation and evidence overlaps. We will advise on the right approach for your situation at the outset.',
  },
  {
    q: 'Why is ISO 9001:2015 so focused on risk compared to earlier versions?',
    a: 'Earlier versions of the standard were process-focused but did not explicitly require risk-based thinking. The 2015 revision introduced Clause 6.1 — Risks and Opportunities — because ISO recognised that businesses managing risk proactively produce more consistent, reliable outcomes. It is not about creating a bureaucratic risk register; it is about demonstrating that your business thinks ahead and manages what could go wrong.',
  },
  {
    q: 'Will getting certified actually increase sales?',
    a: 'For most of our clients, yes — and often more directly than they expect. Many larger buyers and public sector procurement teams require ISO certification as a minimum to tender. Beyond that, certification demonstrates to any potential customer that an independent body has reviewed your processes and approved them. It builds trust without the buyer having to audit you themselves.',
  },
  {
    q: 'How long does certification take and what does it cost?',
    a: <>For a UK SME with no existing management system, realistic timelines run 2 to 9 months depending on your starting point and internal capacity. For cost, <Link href="/iso-readiness-assessment" className="text-accent font-semibold hover:underline">try our free estimator</Link>: four quick questions give you a day count and cost, and we then agree a fixed fee with you. Certification body fees are separate and are set by the body you choose.</>,
  },
];

export default function Home() {
  return (
    <>
      {/* JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          "name": "Anacruses Associates Ltd",
          "description": "Expert ISO consultancy for UK businesses. CQI/IRCA and TRECCERT certified Lead Auditor.",
          "url": "https://anacruses.co.uk",
          "telephone": "07792259840",
          "email": "assurance@anacruses.co.uk",
          "address": { "@type": "PostalAddress", "addressRegion": "Hertfordshire", "addressCountry": "GB" },
          "areaServed": "GB",
          "serviceType": "ISO Management Systems Consultancy",
        })}}
      />

      {/* HERO */}
      <section className="bg-navy text-white relative overflow-hidden">
        <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute -right-24 -top-6 h-[150%] w-auto hidden md:block">
          <path fill="#134A6E" d="M2 92 35 15 45 38.3 22 92Z" />
          <path fill="#124568" d="M38 8H62L98 92H74Z" />
        </svg>
        <div className="relative z-10 max-w-6xl mx-auto px-4 py-10 md:py-14">
          <div className="max-w-3xl">
            <p className="text-accent font-semibold text-base mb-4">
              ISO consultancy, implementation and auditing
            </p>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
              Management systems,<br /><span className="text-accent">done properly.</span>
            </h1>
            <p className="text-xl text-ice-100 leading-relaxed mb-4 max-w-2xl">
              Expert ISO consultancy for businesses in Hertfordshire and across the UK — getting you certified, keeping you compliant, and making sure the work pays off long after audit day.
            </p>
            <div className="flex flex-wrap gap-4 mb-6">
              <Link href="/contact" className="btn-primary">Book a Free Consultation</Link>
              <Link href="/about" className="btn-outline">How We Work</Link>
            </div>
            {/* Contact details in hero */}
            <div className="flex flex-wrap gap-x-6 gap-y-1 text-ice-100 text-sm">
              <a href="tel:07792259840" className="hover:text-accent transition-colors">📞 07792 259840</a>
              <a href="mailto:assurance@anacruses.co.uk" className="hover:text-accent transition-colors">✉ assurance@anacruses.co.uk</a>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-navy-dark border-t border-navy-light">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2">
          {credentials.map(c => (
            <span key={c} className="text-accent text-xs font-medium flex items-center gap-1">
              <span className="text-accent">◆</span> {c}
            </span>
          ))}
        </div>
      </section>

      {/* WHY ANACRUSES */}
      <section className="bg-mist py-10">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-navy mb-2 text-center">Why choose Anacruses?</h2>
          <p className="text-center text-gray-500 mb-4 max-w-xl mx-auto">
            Rob Pragnell brings over 20 years of ISO experience to every project. Here is what sets us apart.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Deep Experience', body: 'Over 20 years implementing and auditing ISO standards across manufacturing, technology, healthcare, construction and professional services.' },
              { title: 'Independent & Honest', body: 'We work with you to choose the right certification body for your sector, budget and timescales — and we will always tell you if the timing is not right.' },
              { title: 'Results That Stick', body: 'Certification is only the beginning. We build management systems that continue to work after the auditors leave — systems your team actually uses and that genuinely improve how your business operates.' },
            ].map(item => (
              <div key={item.title} className="card border-t-4 border-t-accent">
                <h3 className="text-navy font-bold text-lg mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="py-10">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-navy mb-2 text-center">ISO Standards We Cover</h2>
          <p className="text-center text-gray-500 mb-4 max-w-xl mx-auto">
            We help UK businesses certify to the standards their customers and supply chains require.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(s => (
              <Link key={s.href} href={s.href}
                className="card group hover:border-accent border border-transparent flex flex-col">
                <div className="flex items-start justify-between mb-3">
                  <span className="bg-navy text-white text-xs font-bold px-2 py-1 rounded">{s.std}</span>
                  <span className="text-2xl">{s.icon}</span>
                </div>
                <h3 className="font-bold text-navy mb-2 group-hover:text-accent transition-colors">{s.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed flex-grow">{s.desc}</p>
                <div className="mt-4 text-accent text-sm font-semibold">Learn more →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ESTIMATOR AND NEWSLETTER */}
      <section className="bg-mist py-10">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-5 gap-6">
          <div className="card border-t-4 border-t-accent md:col-span-3 flex flex-col items-start md:p-8">
            <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Free tool</p>
            <h2 className="text-2xl md:text-3xl font-bold text-navy mb-3">Not sure where you&apos;d land on cost or timeline?</h2>
            <p className="text-gray-600 mb-6 flex-grow">
              Answer four quick questions and get an instant day-count and cost estimate for your certification — the same reference we use to scope every real engagement.
            </p>
            <Link href="/iso-readiness-assessment" className="btn-primary">Get your free estimate →</Link>
          </div>
          <div className="card border-t-4 border-t-navy md:col-span-2 flex flex-col items-start md:p-8">
            <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Newsletter</p>
            <h2 className="text-2xl font-bold text-navy mb-3">Get ISO Insights by email</h2>
            <p className="text-gray-600 mb-6 flex-grow">
              Standards updates and practical advice in plain English, once a fortnight, from a working Lead Auditor. Free, and easy to stop.
            </p>
            <Link href="/resources#newsletter" className="inline-block border-2 border-navy text-navy font-semibold px-6 py-3 rounded hover:bg-navy hover:text-white transition-colors duration-200 text-sm tracking-wide">Sign up free →</Link>
          </div>
        </div>
      </section>

      {/* ABOUT STRIP */}
      <section className="bg-navy text-white py-10">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row gap-10 items-center">
          {/* Rob's photo */}
          <div className="flex-shrink-0">
            <img
              src="/images/rob.jpg"
              alt="Rob Pragnell — ISO Consultant"
              className="w-48 h-48 rounded-full object-cover object-center border-4 border-accent shadow-xl"
            />
          </div>
          <div className="flex-grow">
            <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Meet the consultant</p>
            <h2 className="text-3xl font-bold mb-4">Rob Pragnell</h2>
            <p className="text-ice-100 leading-relaxed mb-4 max-w-2xl">
              Rob is a CQI/IRCA and TRECCERT certified Lead Auditor across ISO 9001, 14001, 27001, 45001 and 42001. With over 20 years of experience implementing and auditing ISO standards across the UK, he is also a TRECCERT ISO Standards Trainer and an ISO 42001 Implementer and Practitioner.
            </p>
            <p className="text-ice-100 leading-relaxed mb-4 max-w-2xl">
              Rob works directly with every Anacruses client — you will always deal with the expert, not a junior consultant or a subcontractor.
            </p>
            <Link href="/about" className="btn-outline">Full biography →</Link>
          </div>
        </div>
      </section>

      {/* PROCESS STRIP */}
      <section className="py-10 bg-mist">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-navy mb-2 text-center">How certification works</h2>
          <p className="text-center text-gray-500 mb-6">A clear, managed process from first conversation to certificate.</p>
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-6 text-center">
            {process.map(({ num, title, desc }) => (
              <div key={num} className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-navy text-white font-bold text-lg flex items-center justify-center mb-3">{num}</div>
                <div className="font-bold text-navy mb-2">{title}</div>
                <div className="text-gray-500 text-xs leading-relaxed">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-navy mb-2 text-center">Common questions</h2>
          <p className="text-center text-gray-500 mb-6">The questions we get asked most before a first conversation.</p>
          <div className="space-y-4">
            {faqs.map(({ q, a }) => (
              <div key={q} className="card border-l-4 border-l-accent">
                <h3 className="font-bold text-navy mb-2">{q}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="bg-accent py-8 text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-3">Ready to get certified?</h2>
          <p className="mb-4 opacity-90">Book a free, no-obligation consultation. We will tell you exactly what is involved, how long it will take, and what it will cost.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="inline-block bg-white text-accent-dark font-bold px-8 py-3 rounded hover:bg-gray-100 transition-colors">
              Book a Free Consultation
            </Link>
            <a href="tel:07792259840" className="text-white font-semibold hover:underline">
              or call 07792 259840
            </a>
          </div>
          <p className="mt-3 text-sm opacity-80">
            Or email us at <a href="mailto:assurance@anacruses.co.uk" className="underline hover:opacity-100">assurance@anacruses.co.uk</a>
          </p>
        </div>
      </section>
    </>
  );
}
