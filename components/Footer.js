'use client';

import Link from 'next/link';

export default function Footer() {
  const handlePhoneClick = () => {
    if (window.gtag) {
      window.gtag('event', 'phone_click', {
        'event_category': 'engagement',
        'event_label': 'phone_call',
        'value': 1,
      });
    }
  };

  return (
    <footer className="bg-navy-dark text-white py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <img src="/images/anacruses-logo-reversed.svg" alt="Anacruses Associates Ltd" width="196" height="56" className="h-14 w-auto mb-4" />
            <p className="text-sm text-gray-300 mb-4">
              <span className="block font-semibold text-white">Management systems, done properly.</span>
              ISO consultancy, implementation and auditing.
            </p>
            <div className="text-sm text-gray-400">
              <p><strong>Company:</strong> 14420827</p>
              <p><strong>VAT:</strong> 468 6796 17</p>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/services/iso-9001" className="hover:text-white transition">ISO 9001</Link></li>
              <li><Link href="/services/iso-14001" className="hover:text-white transition">ISO 14001</Link></li>
              <li><Link href="/services/iso-9001-2026" className="hover:text-white transition">ISO 9001:2026</Link></li>
              <li><Link href="/services/iso-14001-2026" className="hover:text-white transition">ISO 14001:2026</Link></li>
              <li><Link href="/services/iso-27001" className="hover:text-white transition">ISO 27001</Link></li>
              <li><Link href="/services/iso-45001" className="hover:text-white transition">ISO 45001</Link></li>
              <li><Link href="/services/iso-42001" className="hover:text-white transition">ISO 42001</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-bold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/iso-readiness-assessment" className="hover:text-white transition">Readiness &amp; Cost Estimator</Link></li>
              <li><Link href="/insights" className="hover:text-white transition">Insights</Link></li>
              <li><Link href="/resources#newsletter" className="hover:text-white transition">Newsletter</Link></li>
              <li><Link href="/sectors" className="hover:text-white transition">Sectors</Link></li>
              <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition">Privacy</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <div className="space-y-3 text-sm text-gray-300">
              <div>
                <p className="font-semibold text-white mb-1">Phone</p>
                <a 
                  href="tel:07792259840"
                  onClick={handlePhoneClick}
                  className="hover:text-white transition"
                >
                  07792 259840
                </a>
              </div>
              <div>
                <p className="font-semibold text-white mb-1">Email</p>
                <a 
                  href="mailto:rob.pragnell@anacruses.co.uk"
                  className="hover:text-white transition"
                >
                  rob.pragnell@anacruses.co.uk
                </a>
              </div>
              <div>
                <p className="font-semibold text-white mb-1">LinkedIn</p>
                <a
                  href="https://www.linkedin.com/company/anacruses-associates-ltd/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  Follow Anacruses
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-navy-light pt-8 flex flex-col sm:flex-row justify-between items-start gap-4 text-sm text-gray-400">
          <div className="space-y-1">
            <p>&copy; 2027 Anacruses Associates Ltd. All rights reserved.</p>
            <p>Registered in England and Wales, company number 14420827. Registered office: 5 Ducketts Wharf, South Street, Bishop&apos;s Stortford, Hertfordshire, CM23&nbsp;3AR.</p>
          </div>
          <div className="shrink-0 flex gap-4">
            <button type="button" onClick={() => window.dispatchEvent(new Event('open-cookie-settings'))} className="hover:text-white transition">Cookie settings</button>
            <Link href="/privacy" className="hover:text-white transition">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
