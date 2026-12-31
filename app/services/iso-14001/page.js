import Link from 'next/link';
import RelatedInsights from "../../../components/RelatedInsights";

export const metadata = {
  title: 'ISO 14001 Consultant UK — Environmental Management Certification',
  description: 'ISO 14001 environmental management certification for UK businesses. Expert consultancy from a CQI/IRCA certified Lead Auditor with 20+ years experience.',
};

export default function ISO14001() {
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
                name: 'How long does ISO 14001 certification take?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'For a UK SME, ISO 14001 certification typically takes 2 to 9 months from gap analysis to certificate. Organisations already holding ISO 9001 or ISO 45001 can often integrate ISO 14001 more quickly due to shared framework elements.',
                },
              },
              {
                '@type': 'Question',
                name: 'How much does ISO 14001 certification cost in the UK?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'The cost depends on your size, your starting point and how many standards you need. Our free estimator gives you a day count and cost in four quick questions, and we then agree a fixed fee with you. Certification body fees are separate and are set by the body you choose.',
                },
              },
              {
                '@type': 'Question',
                name: 'Does ISO 14001 help win public sector contracts?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes. Many local authorities and government departments assess environmental management as part of their procurement scoring. ISO 14001 provides objective, independently verified evidence of your environmental commitment — which carries significantly more weight than a self-declared environmental policy.',
                },
              },
              {
                '@type': 'Question',
                name: 'What is an environmental aspect in ISO 14001?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'An environmental aspect is an element of your organisation\'s activities, products, or services that interacts with the environment — for example, energy consumption, waste generation, water use, or vehicle emissions. ISO 14001 requires you to identify your significant aspects and manage the impacts associated with them.',
                },
              },
              {
                '@type': 'Question',
                name: 'What is the difference between ISO 14001:2015 and ISO 14001:2026?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'ISO 14001:2026 was published in April 2026. It adds a new Clause 6.3 on change management, broadens environmental context to include biodiversity, pollution and resource availability, and builds in the 2024 climate change amendment. Certificates to ISO 14001:2015 remain valid until 30 April 2029.',
                },
              },
            ],
          }),
        }}
      />

      <section className="bg-navy text-white py-10 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=80" alt="" className="w-full h-full object-cover opacity-10" />
        </div>
        <div className="max-w-6xl mx-auto px-4">
          <span className="bg-accent text-on-accent text-xs font-bold px-2 py-1 rounded mb-4 inline-block">ISO 14001</span>
          <h1 className="text-4xl font-bold mb-4">Environmental Management Systems</h1>
          <p className="text-xl text-ice-100 max-w-2xl">
            Demonstrate your environmental commitment, reduce your operational impact, and win contracts where sustainability is assessed.
          </p>
        </div>
      </section>

      <section className="py-8">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2 space-y-5 text-gray-700 leading-relaxed">

            <div className="card border-l-4 border-l-accent">
              <p className="text-sm text-gray-700">
                <strong className="text-navy">ISO 14001:2026 is now published.</strong> Certificates to the 2015 edition remain valid during the transition period.{' '}
                <Link href="/services/iso-14001-2026" className="text-accent hover:underline">See the ISO 14001:2026 page →</Link>
              </p>
            </div>

            <p className="text-gray-600 leading-relaxed border-l-4 border-accent pl-4 py-1">
              ISO 14001 is the international standard for Environmental Management Systems. It provides a framework for identifying and controlling the environmental impacts of your operations and for demonstrating environmental responsibility to clients, supply chains, and public sector buyers. UK certification typically takes 2 to 9 months for an SME.
            </p>

            <h2 className="text-2xl font-bold text-navy">What is ISO 14001?</h2>
            <p>
              ISO 14001 is the international standard for Environmental Management Systems. It provides a framework for organisations to manage their environmental responsibilities in a systematic way — reducing waste, cutting energy use, ensuring legal compliance, and demonstrating genuine environmental commitment to customers and stakeholders.
            </p>
            <p>
              Over 300,000 organisations worldwide hold ISO 14001 certification. It is increasingly required as a condition of tendering for public sector contracts and large corporate supply chains, particularly in construction, engineering, manufacturing, and facilities management.
            </p>

            <h2 className="text-2xl font-bold text-navy mt-6">Who needs ISO 14001?</h2>
            <p>ISO 14001 is particularly valuable for businesses that:</p>
            <ul className="list-none space-y-2">
              {[
                'Tender for public sector or local authority contracts where environmental management is assessed',
                'Supply to large corporates with sustainability requirements in their procurement criteria',
                'Operate in sectors with significant environmental impact — construction, manufacturing, logistics, facilities',
                'Want to reduce energy costs, waste disposal costs, or raw material usage',
                'Face increasing scrutiny from clients or regulators on environmental performance',
                'Are building an ESG (Environmental, Social and Governance) strategy',
              ].map(item => (
                <li key={item} className="flex gap-2 text-sm">
                  <span className="text-accent flex-shrink-0 mt-1">◆</span>{item}
                </li>
              ))}
            </ul>

            <h2 className="text-2xl font-bold text-navy mt-6">How Anacruses helps</h2>
            <p>
              We start with a gap analysis — understanding your current environmental impacts, legal obligations, and how your existing processes compare to what ISO 14001 requires. From there, we build a practical Environmental Management System that fits your business, not a generic template.
            </p>
            <p>
              We handle all documentation — your environmental policy, objectives, aspects and impacts register, legal register, and operational procedures. We train your team, conduct your internal audit, and support you through the external certification audit.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 my-6 text-center text-xs">
              {['Gap Analysis', 'Aspects & Impacts', 'Documentation', 'Internal Audit', 'Certification'].map((s, i) => (
                <div key={s} className="bg-mist rounded p-3">
                  <div className="w-7 h-7 rounded-full bg-navy text-white font-bold text-sm flex items-center justify-center mx-auto mb-2">{i+1}</div>
                  <div className="font-semibold text-navy">{s}</div>
                </div>
              ))}
            </div>

            <p className="text-sm font-semibold text-navy">
              Typical implementation timeline: 2 to 9 months, depending on your organisation's size, number of sites, and the complexity of your environmental aspects.
            </p>

            <h2 className="text-2xl font-bold text-navy mt-6">ISO 14001 and integrated management systems</h2>
            <p>
              ISO 14001 shares the same high-level structure (Annex SL) as ISO 9001 and ISO 45001. If you already hold ISO 9001, adding ISO 14001 is significantly more efficient — much of the documentation, risk management, and audit framework can be integrated. This is known as an Integrated Management System (IMS) and is an area where Anacruses has considerable expertise.
            </p>

            <h2 className="text-2xl font-bold text-navy mt-6">Frequently asked questions</h2>
            <div className="space-y-4">
              {[
                {
                  q: 'How long does ISO 14001 certification take?',
                  a: 'For a UK SME, typically 2 to 9 months from gap analysis to certificate. Organisations already holding ISO 9001 can often integrate ISO 14001 more quickly.',
                },
                {
                  q: 'How much does ISO 14001 cost?',
                  a: <>The cost depends on your size, your starting point and how many standards you need. <Link href="/iso-readiness-assessment" className="text-accent font-semibold hover:underline">Our free estimator</Link> gives you a day count and cost in four quick questions, and we then agree a fixed fee with you. Certification body fees are separate and are set by the body you choose.</>,
                },
                {
                  q: 'Does ISO 14001 help win public sector contracts?',
                  a: 'Yes. Many local authorities assess environmental management in procurement scoring. ISO 14001 provides independently verified evidence that carries significantly more weight than a self-declared policy.',
                },
                {
                  q: 'What is an environmental aspect?',
                  a: 'An element of your operations that interacts with the environment — energy use, waste, water, emissions. ISO 14001 requires you to identify significant aspects and manage associated impacts.',
                },
                {
                  q: 'What changed in ISO 14001:2026?',
                  a: 'ISO 14001:2026 was published in April 2026. It adds a new change management clause (6.3), broadens environmental context to include biodiversity, pollution and resource availability, and builds in the 2024 climate change amendment. 2015 certificates stay valid until 30 April 2029.',
                },
              ].map(({ q, a }) => (
                <div key={q} className="border-l-4 border-mist pl-4">
                  <p className="font-bold text-navy text-sm mb-1">{q}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{a}</p>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <Link href="/contact" className="btn-primary">Get a quote for ISO 14001 →</Link>
            </div>
          </div>

          <aside className="space-y-5">
            <div className="card border-t-4 border-t-accent">
              <h3 className="font-bold text-navy mb-2 text-sm">Rob's ISO 14001 credentials</h3>
              <ul className="text-xs text-gray-600 space-y-1.5">
                {[
                  'CQI/IRCA Certified Lead Auditor — ISO 14001',
                  '20+ years implementing environmental management systems',
                  'Experience across construction, manufacturing and services',
                  'ISO ESG Committee contributor — current standards development',
                  'Approved by multiple UKAS-accredited certification bodies, including ISOQAR',
                ].map(c => (
                  <li key={c} className="flex gap-2"><span className="text-accent">◆</span>{c}</li>
                ))}
              </ul>
            </div>
            <div className="card bg-mist">
              <h3 className="font-bold text-navy mb-2 text-sm">Did you know?</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                ISO 14001 certification can give you a material advantage when tendering for public sector contracts. Many local authorities and government departments assess environmental management as part of their procurement scoring — ISO 14001 provides objective evidence of your commitment.
              </p>
            </div>
            <div className="card border-t-4 border-t-accent">
              <h3 className="font-bold text-navy mb-2 text-sm">Free tool</h3>
              <p className="text-xs text-gray-600 leading-relaxed mb-3">Not sure where you'd land on cost or timeline? Answer four quick questions and get an instant day-count and cost estimate for ISO 14001.</p>
              <Link href="/iso-readiness-assessment" className="text-accent text-xs font-semibold hover:underline">Get your estimate →</Link>
            </div>
            <div className="card">
              <h3 className="font-bold text-navy mb-2 text-sm">Related services</h3>
              <ul className="text-xs text-gray-600 space-y-1.5">
                {[
                  ['ISO 9001 — Quality', '/services/iso-9001'],
                  ['ISO 45001 — Health & Safety', '/services/iso-45001'],
                  ['ISO 27001 — Information Security', '/services/iso-27001'],
                  ['Get Certified — Our Process', '/get-certified'],
                ].map(([label, href]) => (
                  <li key={href}><Link href={href} className="text-accent hover:text-accent-dark">{label} →</Link></li>
                ))}
              </ul>
            </div>
            <RelatedInsights tag="ISO 14001" />
          </aside>
        </div>
      </section>

      <section className="bg-accent py-10 text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-xl font-bold mb-3">Ready to get ISO 14001 certified?</h2>
          <p className="opacity-90 mb-5 text-sm">Book a free consultation and we will explain exactly what is involved for your business — including how to integrate it with any existing ISO certifications.</p>
          <Link href="/contact" className="inline-block bg-white text-accent-dark font-bold px-8 py-3 rounded hover:bg-gray-100 transition-colors">
            Book a Free Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
