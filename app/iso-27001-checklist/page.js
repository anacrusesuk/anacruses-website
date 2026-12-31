import Link from 'next/link';
import ChecklistForm from '../../components/ChecklistForm';

export const metadata = {
  title: 'Free ISO 27001 Certification Checklist for UK SMEs',
  description:
    'Download the free ISO 27001 Certification Checklist — everything a UK business needs to verify before its Stage 2 audit. Written by a TRECCERT certified Lead Auditor.',
};

export default function ISO27001Checklist() {
  return (
    <>
      <section className="bg-navy text-white py-10 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=80"
            alt=""
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-4">
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Free Resource</p>
          <h1 className="text-4xl font-bold mb-4 max-w-2xl">
            ISO 27001 Certification Checklist for UK SMEs
          </h1>
          <p className="text-xl text-ice-100 max-w-2xl">
            Everything your business needs to verify before the Stage 2 certification audit —
            written by a TRECCERT certified Lead Auditor with 20+ years of ISO experience.
          </p>
        </div>
      </section>

      <section className="py-10">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-start">

          <div>
            <h2 className="text-2xl font-bold text-navy mb-4">What the checklist covers</h2>
            <div className="space-y-4">
              {[
                {
                  title: 'Scope and context',
                  body: 'Confirm your ISMS scope is documented correctly and matches operational reality — including remote workers, cloud systems, and outsourced functions.',
                },
                {
                  title: 'Risk assessment and Statement of Applicability',
                  body: 'The two areas most commonly responsible for Stage 2 failures. Every required element is listed so nothing is missed.',
                },
                {
                  title: 'All 93 Annex A controls',
                  body: 'Organisational, People, Physical, and Technological controls — including the 11 new controls added in ISO 27001:2022.',
                },
                {
                  title: 'Internal audit requirements',
                  body: 'What a rigorous internal audit looks like and what certification auditors check in your audit records.',
                },
                {
                  title: 'The five most common Stage 2 failure reasons',
                  body: 'From 20+ years of working with ISO standards — the specific gaps that cause businesses to fail or receive major nonconformities.',
                },
              ].map(item => (
                <div key={item.title} className="card border-l-4 border-l-accent">
                  <h3 className="font-bold text-navy mb-1">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-mist rounded-lg">
              <p className="text-sm text-gray-600 leading-relaxed">
                <strong className="text-navy">Already read our ISO 27001 guide?</strong>{' '}
                This checklist is the practical companion — use it to verify your readiness at each stage.{' '}
                <Link href="/insights/how-to-get-iso-27001-certified-uk" className="text-accent underline">
                  Read the complete guide →
                </Link>
              </p>
            </div>
          </div>

          <div>
            <div className="card border-t-4 border-t-accent">
              <h2 className="text-xl font-bold text-navy mb-1">Get the free checklist</h2>
              <p className="text-gray-500 text-sm mb-6">
                Enter your details below. The PDF will be emailed to you immediately.
              </p>

              <ChecklistForm standard="27001" />

              <p className="text-xs text-gray-500 mt-4 leading-relaxed">
                We will email you the checklist. We may send you a couple of short follow-up emails about it. Just reply to say no thanks and we&apos;ll stop. The newsletter is only sent if you tick the box.
                Your data is held securely, and we never sell it or pass it on for marketing.
                You can unsubscribe at any time.
              </p>
            </div>

            <div className="card border-t-4 border-t-navy mt-5">
              <div className="flex items-center gap-3 mb-3">
                <img
                  src="/images/rob.jpg"
                  alt="Rob Pragnell"
                  className="w-12 h-12 rounded-full object-cover object-center border-2 border-accent"
                />
                <div>
                  <p className="font-bold text-navy text-sm">Rob Pragnell</p>
                  <p className="text-gray-500 text-xs">CQI/IRCA &amp; TRECCERT Lead Auditor · 20+ years</p>
                </div>
              </div>
              <p className="text-gray-600 text-xs leading-relaxed">
                CQI &amp; TRECCERT certified Lead Auditor across ISO 9001, 14001, 27001, 45001 &amp; 42001.
                Every Anacruses client works directly with Rob — not a junior consultant.
              </p>
              <Link href="/about" className="text-accent text-xs hover:underline mt-2 inline-block">
                Full biography →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
