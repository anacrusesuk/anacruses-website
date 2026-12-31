import Link from 'next/link';

export const metadata = {
  title: 'ISO Resources & Newsletter',
  description: 'Free ISO 9001, ISO 27001 and ISO 45001 certification checklists, a free readiness estimate, and the ISO Insights newsletter from Anacruses Associates Ltd.',
};

export default function Resources() {
  return (
    <>
      <section className="bg-navy text-white py-10">
        <div className="max-w-6xl mx-auto px-4">
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Resources</p>
          <h1 className="text-4xl font-bold mb-4">Stay Ahead on ISO</h1>
          <p className="text-xl text-ice-100 max-w-2xl">
            Practical ISO insights, regulatory updates and certification guidance — direct to your inbox. Written by a working Lead Auditor, not a content team.
          </p>
        </div>
      </section>

      <section className="py-10">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-start">

          {/* What you get */}
          <div>
            <h2 className="text-2xl font-bold text-navy mb-4">What you'll receive</h2>
            <div className="space-y-4">
              {[
                { title: 'ISO standards updates', body: 'When standards change — as ISO 9001 and ISO 14001 did in 2026 — you will hear what it means in practice from a working Lead Auditor, not a press release.' },
                { title: 'Practical certification guidance', body: 'The questions clients ask most often, answered honestly. How long it takes, what it costs, what auditors actually look for.' },
                { title: 'AI governance and ISO 42001', body: `The standard most businesses haven't heard of yet — but will need. Early briefings on where AI governance is heading.` },
                { title: 'No spam, ever', body: `Useful content only, when there's something worth saying. Unsubscribe in one click at any time.` },
              ].map(item => (
                <div key={item.title} className="card border-l-4 border-l-accent">
                  <h3 className="font-bold text-navy mb-1">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-mist rounded-lg text-xs text-gray-500 leading-relaxed">
              By signing up you agree to receive the ISO Insights newsletter, usually once a fortnight, from Anacruses Associates Ltd. Your data will be stored securely by Brevo, and we never sell it or pass it on for marketing. You can unsubscribe at any time. View our <Link href="/privacy" className="text-accent underline">privacy information</Link>.
            </div>
          </div>

          {/* Form */}
          <div>
            <div id="newsletter" className="card border-t-4 border-t-accent scroll-mt-24">
              <h2 className="text-xl font-bold text-navy mb-2">Sign up for ISO Insights</h2>
              <p className="text-gray-500 text-sm mb-4">For UK business owners and managers who want to stay ahead on ISO certification and compliance.</p>
              <iframe title="Newsletter sign-up form"
                width="100%"
                height="480"
                src="https://b063a5c1.sibforms.com/serve/MUIFAPGvQY5DN6LOdavajVvyLw4R1MXk_AIA_f-IdW0tmuA8kf5yEURjcB1QlFcgauY8lW7MAgjWIPwfx8315ujTtFrwl6NjI6gGvziVhBZxANAIrkii_YhF4kpUsxN369YhJ5mgMwtnpPgclTmhIUXtzOOHB22zSj0ObwBdTNGfdpI_G52yZ96eUmyFMDQRkS_yqdJfSygUsV-ZWg=="
                frameBorder="0"
                scrolling="no"
                allowFullScreen
                style={{display:'block', maxWidth:'100%', border:'none'}}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Free downloads */}
      <section className="pb-10">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-navy mb-2">Free downloads and tools</h2>
          <p className="text-gray-600 text-sm mb-6">Written from the auditor's side of the table. Each checklist is sent straight to your inbox.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { title: 'ISO 9001 Certification Checklist', body: 'Quality management: the areas your certification body will examine and what it expects to see.', href: '/iso-9001-checklist', cta: 'Download free checklist →' },
              { title: 'ISO 27001 Certification Checklist', body: 'Information security: scope, risk, the Statement of Applicability and the Annex A controls, item by item.', href: '/iso-27001-checklist', cta: 'Download free checklist →' },
              { title: 'ISO 45001 Certification Checklist', body: 'Health and safety: the audit areas and required items, from worker consultation to incident investigation.', href: '/iso-45001-checklist', cta: 'Download free checklist →' },
              { title: 'ISO Readiness Assessment', body: 'Answer four quick questions and get an instant day-count and cost estimate for your certification.', href: '/iso-readiness-assessment', cta: 'Get your estimate →' },
            ].map(item => (
              <Link key={item.href} href={item.href} className="card border-t-4 border-t-accent block group hover:shadow-md transition-shadow">
                <h3 className="font-bold text-navy mb-2 text-sm group-hover:text-accent transition-colors">{item.title}</h3>
                <p className="text-gray-600 text-xs leading-relaxed mb-3">{item.body}</p>
                <span className="text-accent text-xs font-semibold">{item.cta}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Insights teaser */}
      <section className="bg-mist py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-xl font-bold text-navy mb-2">Browse ISO Insights</h2>
          <p className="text-gray-600 text-sm mb-4">See the kind of content you can expect before you sign up.</p>
          <Link href="/insights" className="btn-primary">View ISO Insights →</Link>
        </div>
      </section>
    </>
  );
}
