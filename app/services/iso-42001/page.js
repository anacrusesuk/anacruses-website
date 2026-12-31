import Link from 'next/link';
import RelatedInsights from "../../../components/RelatedInsights";

export const metadata = {
  title: 'ISO 42001 Consultant UK — AI Management System Certification',
  description: 'ISO 42001 artificial intelligence management system certification. Expert consultancy from a BSI BridgeAI participant and ISO ESG Committee contributor.',
};

export default function ISO42001() {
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
                name: 'What is ISO 42001?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'ISO 42001:2023 is the world\'s first international standard for Artificial Intelligence Management Systems. Published in December 2023, it provides organisations with a structured framework for governing their AI activities — managing risk, ensuring transparency, maintaining human oversight, and demonstrating accountability for AI systems they develop, deploy, or use.',
                },
              },
              {
                '@type': 'Question',
                name: 'Who needs ISO 42001 certification?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'ISO 42001 is relevant to organisations that develop, sell, or deploy AI systems; technology companies using AI or machine learning in client-facing applications; businesses using large language models or AI tools in processes affecting clients or employees; and companies supplying to regulated industries or public sector buyers where AI governance is assessed.',
                },
              },
              {
                '@type': 'Question',
                name: 'How does ISO 42001 relate to the EU AI Act?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'The EU AI Act, which entered into force in August 2024 and applies in phases, creates compliance obligations for AI systems deployed in or affecting EU markets. ISO 42001 is not legally mandated by the Act, but its framework maps closely to many of the Act\'s requirements — making it an efficient route to demonstrating compliance, particularly for high-risk AI systems.',
                },
              },
              {
                '@type': 'Question',
                name: 'How long does ISO 42001 certification take?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Typical implementation timeline is 2 to 9 months. For organisations already holding ISO 27001, integration with the existing ISMS is significantly more efficient — the two standards share structural elements and many documentation requirements overlap.',
                },
              },
              {
                '@type': 'Question',
                name: 'How much does ISO 42001 certification cost in the UK?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'The cost depends on your size, your starting point and how many standards you need. Our free estimator gives you a day count and cost in four quick questions, and we then agree a fixed fee with you. Certification body fees are separate and are set by the body you choose.',
                },
              },
            ],
          }),
        }}
      />

      <section className="bg-navy text-white py-10 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=1200&q=80" alt="" className="w-full h-full object-cover opacity-10" />
        </div>
        <div className="max-w-6xl mx-auto px-4">
          <span className="bg-accent text-on-accent text-xs font-bold px-2 py-1 rounded mb-4 inline-block">ISO 42001:2023</span>
          <h1 className="text-4xl font-bold mb-4">Artificial Intelligence Management Systems</h1>
          <p className="text-xl text-ice-100 max-w-2xl">
            The world's first international standard for AI governance. Build client trust in your AI systems — and get ahead of the regulatory curve.
          </p>
        </div>
      </section>

      <section className="py-8">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2 space-y-5 text-gray-700 leading-relaxed">

            <p className="text-gray-600 leading-relaxed border-l-4 border-accent pl-4 py-1">
              ISO 42001:2023 is the world's first international standard for Artificial Intelligence Management Systems. It provides a framework for responsible AI governance — managing the risks associated with AI systems, demonstrating ethical AI use to clients and regulators, and providing evidence of compliance with the EU AI Act and emerging UK AI policy. UK certification is a new and growing area; most organisations are currently in the implementation phase.
            </p>

            <h2 className="text-2xl font-bold text-navy">What is ISO 42001?</h2>
            <p>
              ISO 42001:2023 is the international standard for Artificial Intelligence Management Systems (AIMS). Published in December 2023, it is the world's first ISO standard specifically addressing the responsible development, deployment and use of AI systems. It provides organisations with a structured framework for governing their AI activities — managing risk, ensuring transparency, maintaining human oversight, and demonstrating accountability.
            </p>
            <p>
              ISO 42001 follows the same Annex SL high-level structure as ISO 9001, 14001, 27001 and 45001 — which means it can be integrated into an existing management system with considerably less effort than a standalone implementation.
            </p>

            <h2 className="text-2xl font-bold text-navy mt-6">Why ISO 42001 matters now</h2>
            <p>
              AI is moving from a technical feature to a boardroom governance issue. Clients, investors, regulators and supply chain partners are beginning to ask the same questions about AI that they have asked about data protection and information security — what AI are you using? Who oversees it? What happens when it goes wrong? ISO 42001 gives you a defensible, internationally recognised answer.
            </p>
            <p>
              The EU AI Act, which entered into force in August 2024 and applies in phases, creates significant compliance obligations for AI systems deployed in or affecting EU markets. While ISO 42001 is not legally mandated by the Act, its framework maps closely to many of the Act's requirements — making it an efficient route to demonstrating compliance.
            </p>

            <h2 className="text-2xl font-bold text-navy mt-6">Who needs ISO 42001?</h2>
            <ul className="list-none space-y-2">
              {[
                'Organisations that develop, sell, or deploy AI systems as part of their products or services',
                'Technology and software companies using AI or machine learning in client-facing applications',
                'Businesses that use AI tools (including large language models) in processes that affect clients or employees',
                'Companies supplying to the public sector or regulated industries where AI governance is assessed',
                'Any organisation that wants to demonstrate responsible, trustworthy AI use to clients and stakeholders',
                'Businesses building an ESG framework that includes technology governance',
              ].map(item => (
                <li key={item} className="flex gap-2 text-sm">
                  <span className="text-accent flex-shrink-0 mt-1">◆</span>{item}
                </li>
              ))}
            </ul>

            <h2 className="text-2xl font-bold text-navy mt-6">How Anacruses helps</h2>
            <p>
              Anacruses has been working with ISO 42001 since its publication. Rob Pragnell contributes to the ISO ESG Committee and participates in the BSI BridgeAI standards community — which means our clients benefit from insight into not just current requirements, but where AI governance standards are heading.
            </p>
            <p>
              We start by mapping your AI systems — what you develop, what you use, and what you deploy on behalf of clients. We then build your AI Management System: risk assessment, impact assessments, governance policies, roles and responsibilities, and the documented evidence that auditors will require.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 my-6 text-center text-xs">
              {['AI System Mapping', 'Risk & Impact', 'Governance Docs', 'Internal Audit', 'Certification'].map((s, i) => (
                <div key={s} className="bg-mist rounded p-3">
                  <div className="w-7 h-7 rounded-full bg-navy text-white font-bold text-sm flex items-center justify-center mx-auto mb-2">{i+1}</div>
                  <div className="font-semibold text-navy">{s}</div>
                </div>
              ))}
            </div>

            <p className="text-sm font-semibold text-navy">
              Typical implementation timeline: 2 to 9 months. For organisations already holding ISO 27001, integration with the existing ISMS is significantly more efficient.
            </p>

            <h2 className="text-2xl font-bold text-navy mt-6">Frequently asked questions</h2>
            <div className="space-y-4">
              {[
                {
                  q: 'What is ISO 42001?',
                  a: 'The world\'s first international standard for Artificial Intelligence Management Systems, published in December 2023. It provides a framework for governing AI activities — managing risk, ensuring transparency, and demonstrating accountability.',
                },
                {
                  q: 'Who needs ISO 42001 certification?',
                  a: 'Organisations that develop, deploy, or use AI systems — particularly those supplying to regulated industries, public sector buyers, or clients who are beginning to ask governance questions about AI.',
                },
                {
                  q: 'How does ISO 42001 relate to the EU AI Act?',
                  a: 'ISO 42001 is not legally mandated by the EU AI Act, but its framework maps closely to many of the Act\'s requirements — making it an efficient route to demonstrating compliance for businesses affected by the Act.',
                },
                {
                  q: 'How long does ISO 42001 certification take?',
                  a: 'Typically 2 to 9 months. Organisations already holding ISO 27001 can integrate ISO 42001 more efficiently due to shared structural and documentation elements.',
                },
                {
                  q: 'How much does ISO 42001 cost?',
                  a: <>The cost depends on your size, your starting point and how many standards you need. <Link href="/iso-readiness-assessment" className="text-accent font-semibold hover:underline">Our free estimator</Link> gives you a day count and cost in four quick questions, and we then agree a fixed fee with you. Certification body fees are separate and are set by the body you choose.</>,
                },
              ].map(({ q, a }) => (
                <div key={q} className="border-l-4 border-mist pl-4">
                  <p className="font-bold text-navy text-sm mb-1">{q}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{a}</p>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <Link href="/contact" className="btn-primary">Get a quote for ISO 42001 →</Link>
            </div>
          </div>

          <aside className="space-y-5">
            <div className="card border-t-4 border-t-accent">
              <h3 className="font-bold text-navy mb-2 text-sm">Rob's ISO 42001 credentials</h3>
              <ul className="text-xs text-gray-600 space-y-1.5">
                {[
                  'TRECCERT certified ISO/IEC 42001 Lead Auditor',
                  'ISO 42001 Implementer and Practitioner',
                  'Contributor to the ISO ESG Committee',
                  'Participant in BSI BridgeAI standards community',
                  'Delivering ISO 42001 consultancy since 2024',
                ].map(c => (
                  <li key={c} className="flex gap-2"><span className="text-accent">◆</span>{c}</li>
                ))}
              </ul>
            </div>
            <div className="card bg-navy text-white">
              <h3 className="font-bold text-accent mb-2 text-sm">Get ahead of the curve</h3>
              <p className="text-xs text-ice-100 leading-relaxed">
                ISO 42001 is new enough that very few UK businesses have achieved certification. Early certification positions your organisation as a leader in responsible AI — before it becomes a basic compliance requirement.
              </p>
            </div>
            <div className="card border-t-4 border-t-accent">
              <h3 className="font-bold text-navy mb-2 text-sm">Free tool</h3>
              <p className="text-xs text-gray-600 leading-relaxed mb-3">Not sure where you'd land on cost or timeline? Answer four quick questions and get an instant day-count and cost estimate for ISO 42001.</p>
              <Link href="/iso-readiness-assessment" className="text-accent text-xs font-semibold hover:underline">Get your estimate →</Link>
            </div>
            <div className="card">
              <h3 className="font-bold text-navy mb-2 text-sm">Related services</h3>
              <ul className="text-xs text-gray-600 space-y-1.5">
                {[
                  ['ISO 27001 — Information Security', '/services/iso-27001'],
                  ['ISO 9001 — Quality', '/services/iso-9001'],
                  ['Get Certified — Our Process', '/get-certified'],
                ].map(([label, href]) => (
                  <li key={href}><Link href={href} className="text-accent hover:text-accent-dark">{label} →</Link></li>
                ))}
              </ul>
            </div>
            <RelatedInsights tag="ISO 42001" />
          </aside>
        </div>
      </section>

      <section className="bg-accent py-10 text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-xl font-bold mb-3">Interested in ISO 42001?</h2>
          <p className="opacity-90 mb-5 text-sm">This is an emerging standard and many organisations are still at the 'what does it mean for us?' stage. Book a free conversation — no commitment required.</p>
          <Link href="/contact" className="inline-block bg-white text-accent-dark font-bold px-8 py-3 rounded hover:bg-gray-100 transition-colors">
            Book a Free Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
