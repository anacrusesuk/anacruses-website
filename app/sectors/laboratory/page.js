import Link from 'next/link';

export const metadata = {
  title: 'ISO 17025 & ISO 17065 for Labs & Testing',
  description: 'ISO 17025 testing accreditation and ISO 17065 product certification. UKAS support for UK laboratories. Free consultation.',
};

export default function LaboratoryPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is the difference between ISO 17025 and ISO 17065?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'ISO 17025 accredits testing and calibration laboratories. ISO 17065 accredits product certification bodies — organisations that certify a product meets a defined standard. Most testing labs need 17025; product certifiers need 17065.',
        },
      },
      {
        '@type': 'Question',
        name: 'Do we need UKAS accreditation, or is ISO 9001 enough?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "For laboratory services, they're not interchangeable. UKAS accreditation to ISO 17025 additionally demonstrates technical competence in your specific tests — measurement uncertainty, method validation, traceability — which many regulators specifically require.",
        },
      },
      {
        '@type': 'Question',
        name: 'How long does UKAS laboratory accreditation take?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "UKAS accreditation typically takes 9 to 18 months from initial engagement to accreditation, depending on your laboratory's starting position and the breadth of scope sought.",
        },
      },
      {
        '@type': 'Question',
        name: 'What does the UKAS assessment involve?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'UKAS assessment includes a desk review of your documentation, a formal on-site visit where assessors witness your testing or calibration methods directly, and ongoing surveillance assessments to maintain accreditation.',
        },
      },
      {
        '@type': 'Question',
        name: 'How much does UKAS accreditation cost?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'The cost depends on your scope, the number of sites and your starting point. Our free estimator gives you a day count and cost for ISO 17025 in four quick questions, and we then agree a fixed fee with you. UKAS fees are separate. For ISO 17065, get in touch and we will talk it through.',
        },
      },
      {
        '@type': 'Question',
        name: 'Do we need any other ISO standards alongside our lab accreditation?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Often, yes — it depends on what the lab handles day to day. ISO 14001 and 45001 come up for labs working with hazardous materials or with strong environmental and safety obligations. ISO 27001 is increasingly relevant where test data and results are held in a LIMS or shared digitally with clients. And where AI-assisted analysis or automated result interpretation is part of the workflow, ISO 42001 is becoming a live question too. We can support any of these alongside your 17025/17065 accreditation.',
        },
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <section className="bg-navy text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-xs md:text-sm font-semibold text-accent mb-3 tracking-wide">UKAS ACCREDITATION FOR LABORATORIES</p>
          <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
            ISO 17025 & ISO 17065 Accreditation
          </h1>
          <p className="text-lg text-ice-100 mb-6 max-w-2xl">
            UKAS-accredited testing and product certification. Unlock premium clients and regulatory contracts.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/contact" className="bg-accent text-on-accent px-6 py-2 rounded text-sm font-semibold hover:bg-accent-dark transition inline-block w-fit">
              Book a Free Call
            </Link>
            <Link href="/sectors" className="border border-accent text-accent px-6 py-2 rounded text-sm font-semibold hover:bg-navy-light transition inline-block w-fit">
              Back to Sectors
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold text-navy mb-4">Why Laboratories Choose ISO 17025 & ISO 17065</h2>
        
        <div className="space-y-4 mb-8 text-base text-gray-700">
          <p>
            Testing laboratories and product certification bodies operate in a regulated world. Clients demand proof that your testing is accurate, your methods are validated, and your results are defensible. UKAS accreditation under ISO 17025 or ISO 17065 provides that proof.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <div className="bg-ice-50 p-6 rounded">
            <h3 className="text-lg font-bold text-navy mb-3">Unlock Premium Clients</h3>
            <p className="text-sm text-gray-700">
              Regulatory bodies and government procurement require UKAS-accredited testing. Accreditation opens those contracts and commands higher fees.
            </p>
          </div>
          <div className="bg-ice-50 p-6 rounded">
            <h3 className="text-lg font-bold text-navy mb-3">Prove Competence</h3>
            <p className="text-sm text-gray-700">
              UKAS assessment confirms your methods are validated, staff are competent, and equipment is calibrated. Independent verification of your competence.
            </p>
          </div>
          <div className="bg-ice-50 p-6 rounded">
            <h3 className="text-lg font-bold text-navy mb-3">Defend Your Results</h3>
            <p className="text-sm text-gray-700">
              Accredited results stand up to customer challenge and legal scrutiny. Courts recognise UKAS-accredited data. Non-accredited results may be questioned.
            </p>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-navy mb-4 mt-10">Cost & Investment</h2>
        
        <p className="text-sm text-gray-700 mb-10">
          The cost depends on your scope, the number of sites and your starting point. <Link href="/iso-readiness-assessment" className="text-accent font-semibold hover:underline">Our free estimator</Link> gives you a day count and cost for ISO 17025 in four quick questions, and we then agree a fixed fee with you. UKAS fees are separate. For ISO 17065, get in touch and we will talk it through.
        </p>

        <h2 className="text-2xl font-bold text-navy mb-4">Common Questions</h2>

        <div className="space-y-4 mb-10 text-sm">
          <div>
            <h3 className="font-bold text-navy mb-1">Can we hold both ISO 9001 and UKAS accreditation?</h3>
            <p className="text-gray-700">
              Yes, and many labs do. ISO 9001 can cover the wider business while UKAS accreditation to ISO 17025 covers the specific tests or calibrations you want independently verified. We can support both together.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-navy mb-1">What happens if we fail a UKAS assessment?</h3>
            <p className="text-gray-700">
              It's uncommon after proper preparation, but not unheard of. UKAS will raise findings that need addressing within a set timeframe before accreditation is granted. We prepare you to minimise findings and support corrective action if any are raised.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-navy mb-1">Can we extend our scope of accreditation later?</h3>
            <p className="text-gray-700">
              Yes. Most laboratories start with a defined scope and extend it as the business grows — adding new test methods or calibration ranges through a scope extension application, rather than starting the whole process again.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-navy mb-1">Do we need any other ISO standards alongside our lab accreditation?</h3>
            <p className="text-gray-700">
              Often, yes — it depends on what the lab handles day to day. ISO 14001 and 45001 come up for labs working with hazardous materials or with strong environmental and safety obligations. ISO 27001 is increasingly relevant where test data and results are held in a LIMS or shared digitally with clients. And where AI-assisted analysis or automated result interpretation is part of the workflow, ISO 42001 is becoming a live question too. We can support any of these alongside your 17025/17065 accreditation.
            </p>
          </div>
        </div>

        <div className="bg-navy text-white p-8 rounded-lg text-center">
          <h2 className="text-2xl font-bold mb-3">Ready to Get Accredited?</h2>
          <p className="text-ice-100 mb-6 text-sm">
            A free 30-minute call is the fastest way to understand accreditation scope, timeline, and investment for your lab.
          </p>
          <Link href="/contact" className="bg-accent text-on-accent px-6 py-2 rounded text-sm font-semibold hover:bg-accent-dark transition inline-block">
            Book a Free Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
