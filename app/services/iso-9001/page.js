import Link from 'next/link';
import RelatedInsights from "../../../components/RelatedInsights";

export const metadata = {
  title: 'ISO 9001 Consultant UK — Quality Management Certification',
  description: 'ISO 9001 quality management certification for UK businesses. CQI/IRCA certified Lead Auditor with 20+ years experience. Gap analysis through to certification.',
};

export default function ISO9001() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'How long does ISO 9001 certification take for a UK SME?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'For a UK SME with no existing quality management system, ISO 9001 certification typically takes 2 to 9 months from gap analysis to certificate. The main variables are your starting point, the scope of certification, and how much internal resource you can commit.',
                },
              },
              {
                '@type': 'Question',
                name: 'How much does ISO 9001 certification cost in the UK?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'The cost depends on your size, your starting point and how many standards you need. Our free estimator gives you a day count and cost in four quick questions, and we then agree a fixed fee with you. Certification body fees are separate and are set by the body you choose.',
                },
              },
              {
                '@type': 'Question',
                name: 'Do I need a consultant to get ISO 9001 certified?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'You do not legally need a consultant. However, businesses without prior ISO experience frequently take significantly longer than necessary, produce systems that fail the first surveillance audit, or spend more correcting mistakes than a consultant would have cost.',
                },
              },
              {
                '@type': 'Question',
                name: 'Is ISO 9001 a legal requirement in the UK?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'No. ISO 9001 is a voluntary standard. However, it is required by many contracts and procurement frameworks — particularly in defence, automotive, aerospace, and public sector supply chains.',
                },
              },
              {
                '@type': 'Question',
                name: 'Can a small business with fewer than 10 employees get ISO 9001?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes. ISO 9001 is designed to be scalable to any organisation size. A five-person company can achieve a fully compliant, auditable quality management system with documentation proportionate to its size and complexity.',
                },
              },
            ],
          }),
        }}
      />

      <section className="bg-navy text-white py-10 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=1200&q=80" alt="" className="w-full h-full object-cover opacity-10" />
        </div>
        <div className="max-w-6xl mx-auto px-4">
          <span className="bg-accent text-on-accent text-xs font-bold px-2 py-1 rounded mb-4 inline-block">ISO 9001</span>
          <h1 className="text-4xl font-bold mb-4">Quality Management Systems</h1>
          <p className="text-xl text-ice-100 max-w-2xl">
            The world's most widely adopted management standard. Required by most large buyers, public sector contracts, and supply chains across every sector.
          </p>
        </div>
      </section>

      <section className="py-8">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2 space-y-5 text-gray-700 leading-relaxed">

            <div className="card border-l-4 border-l-accent">
              <p className="text-sm text-gray-700">
                <strong className="text-navy">ISO 9001:2026 is now published.</strong> Certificates to the 2015 edition remain valid during the transition period.{' '}
                <Link href="/services/iso-9001-2026" className="text-accent hover:underline">See the ISO 9001:2026 page →</Link>
              </p>
            </div>

            <p className="text-gray-600 leading-relaxed border-l-4 border-accent pl-4 py-1">
              ISO 9001 is the international standard for Quality Management Systems, adopted by over one million organisations worldwide. UK businesses pursue ISO 9001 certification to meet supply chain requirements, win public sector contracts, and demonstrate quality assurance to clients. Certification typically takes 2 to 9 months for a UK SME.
            </p>

            <h2 className="text-2xl font-bold text-navy">What is ISO 9001?</h2>
            <p>
              ISO 9001 is the international standard for Quality Management Systems. It sets out a framework for consistently delivering products and services that meet customer requirements and regulatory obligations — and for continuously improving how your organisation works.
            </p>
            <p>
              More than one million organisations worldwide hold ISO 9001 certification. It is recognised across every industry sector and every country. For many UK businesses, it is a condition of being placed on a supplier list, invited to tender, or awarded a contract.
            </p>

            <h2 className="text-2xl font-bold text-navy mt-6">Who needs ISO 9001?</h2>
            <p>Any business that:</p>
            <ul className="list-none space-y-2">
              {[
                'Supplies to the public sector or large corporates and is asked to demonstrate quality assurance',
                'Wants to win contracts where ISO 9001 is a tender requirement',
                'Is experiencing quality issues, customer complaints, or inconsistent service delivery',
                'Wants to improve operational efficiency and reduce costly mistakes',
                'Is growing and needs documented processes to scale reliably',
              ].map(item => (
                <li key={item} className="flex gap-2 text-sm">
                  <span className="text-accent flex-shrink-0 mt-1">◆</span>{item}
                </li>
              ))}
            </ul>

            <h2 className="text-2xl font-bold text-navy mt-6">How Anacruses helps</h2>
            <p>
              We manage the entire process — from understanding where your business currently sits against the standard through to supporting you through the external certification audit. You focus on running your business; we handle the compliance work.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 my-6 text-center text-xs">
              {['Gap Analysis', 'Documentation', 'Training', 'Internal Audit', 'Certification'].map((step, i) => (
                <div key={step} className="bg-mist rounded p-3">
                  <div className="w-7 h-7 rounded-full bg-navy text-white font-bold text-sm flex items-center justify-center mx-auto mb-2">{i+1}</div>
                  <div className="font-semibold text-navy">{step}</div>
                </div>
              ))}
            </div>
            <p className="text-sm font-semibold text-navy">
              Typical implementation timeline: 2 to 9 months, depending on your organisation's size and current level of documentation.
            </p>

            <h2 className="text-2xl font-bold text-navy mt-6">Frequently asked questions</h2>

            <div className="space-y-4">
              {[
                {
                  q: 'How long does ISO 9001 certification take?',
                  a: 'For a UK SME starting from scratch, 2 to 9 months from gap analysis to certificate. Organisations with existing documented processes move faster.',
                },
                {
                  q: 'How much does ISO 9001 cost in the UK?',
                  a: <>The cost depends on your size, your starting point and how many standards you need. <Link href="/iso-readiness-assessment" className="text-accent font-semibold hover:underline">Our free estimator</Link> gives you a day count and cost in four quick questions, and we then agree a fixed fee with you. Certification body fees are separate and are set by the body you choose.</>,
                },
                {
                  q: 'Is ISO 9001 a legal requirement?',
                  a: 'No — it is voluntary. But it is required by many tender frameworks and procurement processes, making it a commercial necessity in defence, aerospace, and public sector supply chains.',
                },
                {
                  q: 'Can a small business get ISO 9001 certified?',
                  a: 'Yes. ISO 9001 scales to any size. A five-person company can achieve full certification with documentation proportionate to its complexity.',
                },
                {
                  q: 'What is the difference between ISO 9001:2015 and ISO 9001:2026?',
                  a: 'ISO 9001:2026 was published in September 2026. The changes are targeted: climate change in context, quality culture and ethics in leadership, a restructured risk and opportunity clause, and broader awareness requirements. Certificates to 2015 stay valid until 30 September 2029. See our ISO 9001:2026 page for detail.',
                },
              ].map(({ q, a }) => (
                <div key={q} className="border-l-4 border-mist pl-4">
                  <p className="font-bold text-navy text-sm mb-1">{q}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{a}</p>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <Link href="/contact" className="btn-primary">Get a quote for ISO 9001 →</Link>
            </div>
          </div>

          <aside className="space-y-5">
            <div className="card border-t-4 border-t-accent">
              <h3 className="font-bold text-navy mb-2 text-sm">Rob's ISO 9001 credentials</h3>
              <ul className="text-xs text-gray-600 space-y-1.5">
                <li className="flex gap-2"><span className="text-accent">◆</span>CQI/IRCA Certified Lead Auditor — ISO 9001</li>
                <li className="flex gap-2"><span className="text-accent">◆</span>Over 20 years implementing ISO 9001 across multiple sectors</li>
                <li className="flex gap-2"><span className="text-accent">◆</span>Internal Audit Manager experience</li>
                <li className="flex gap-2"><span className="text-accent">◆</span>Approved by multiple UKAS-accredited certification bodies, including ISOQAR</li>
              </ul>
            </div>
            <div className="card border-t-4 border-t-accent">
              <h3 className="font-bold text-navy mb-2 text-sm">Free tool</h3>
              <p className="text-xs text-gray-600 leading-relaxed mb-3">Not sure where you'd land on cost or timeline? Answer four quick questions and get an instant day-count and cost estimate for ISO 9001.</p>
              <Link href="/iso-readiness-assessment" className="text-accent text-xs font-semibold hover:underline">Get your estimate →</Link>
            </div>
            <div className="card border-t-4 border-t-accent">
              <h3 className="font-bold text-navy mb-2 text-sm">Free resource</h3>
              <p className="text-xs text-gray-600 leading-relaxed mb-3">Download the free ISO 9001 Certification Checklist, with the areas your certification body will examine and the items it expects to see.</p>
              <Link href="/iso-9001-checklist" className="text-accent text-xs font-semibold hover:underline">Download free checklist →</Link>
            </div>
            <div className="card">
              <h3 className="font-bold text-navy mb-2 text-sm">Related services</h3>
              <ul className="text-xs text-gray-600 space-y-1.5">
                {[
                  ['ISO 14001 — Environmental', '/services/iso-14001'],
                  ['ISO 45001 — Health & Safety', '/services/iso-45001'],
                  ['ISO 27001 — Information Security', '/services/iso-27001'],
                  ['Get Certified — Our Process', '/get-certified'],
                ].map(([label, href]) => (
                  <li key={href}><Link href={href} className="text-accent hover:text-accent-dark">{label} →</Link></li>
                ))}
              </ul>
            </div>
            <RelatedInsights tag="ISO 9001" />
          </aside>
        </div>
      </section>

      <section className="bg-accent py-10 text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-xl font-bold mb-3">Ready to get ISO 9001 certified?</h2>
          <p className="opacity-90 mb-5 text-sm">Book a free consultation and we will explain exactly what is involved for your business.</p>
          <Link href="/contact" className="inline-block bg-white text-accent-dark font-bold px-8 py-3 rounded hover:bg-gray-100 transition-colors">
            Book a Free Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
