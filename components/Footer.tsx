import Link from "next/link";

export default function Footer() {
  return (
    <footer id="footer-sections" className="sections" data-footer-sections>
      
      {/* SECTION 1: BRAND & INFO
          Source Section ID: 65d10c6adcfabe1819ed4e38
          Grid Mapping: Brand (Cols 2-18) | Hours (Cols 18-22) | Find (Cols 22-26)
      */}
      <section 
        className="page-section bg-cream border-t border-olive-dark py-[5vmax] px-[3.75vw]"
        data-section-theme=""
      >
        <div className="max-w-[3000px] mx-auto">
          <div className="flex flex-col md:grid md:grid-cols-24 gap-y-12 md:gap-y-0">
            
            {/* BRAND BLOCK: fe-block-28d67381fae5d5e640a0 */}
            <div className="md:col-start-2 md:col-end-18">
              <h3 className="text-2xl font-serif italic mb-6 text-olive-dark">
                Lilac Template
              </h3>
              <div className="text-sm leading-relaxed text-olive-dark">
                <p>123 Example Road</p>
                <p className="mb-6">Minneapolis, MN</p>
                <div className="flex flex-col gap-1">
                  <a href="mailto:email@example.com" className="underline hover:opacity-50 transition-opacity duration-500">
                    email@example.com
                  </a>
                  <a href="tel:5555555555" className="underline hover:opacity-50 transition-opacity duration-500">
                    (555) 555-5555
                  </a>
                </div>
              </div>
            </div>

            {/* HOURS BLOCK: fe-block-59da32f06407a4e88a0c */}
            <div className="md:col-start-18 md:col-end-22">
              <h4 className="meta-text mb-6 opacity-50">Hours</h4>
              <p className="text-sm text-olive-dark leading-relaxed">
                Monday – Friday<br />
                10am – 6pm
              </p>
            </div>

            {/* FIND BLOCK: fe-block-68af5b312cab0841baff (Right Aligned) */}
            <div className="md:col-start-22 md:col-end-26 md:text-right">
              <h4 className="meta-text mb-6 opacity-50">Find</h4>
              <nav className="flex flex-col gap-2 text-sm text-olive-dark">
                <Link href="/" className="underline hover:opacity-50 transition-opacity duration-500">Home</Link>
                <Link href="/contact" className="underline hover:opacity-50 transition-opacity duration-500">Contact</Link>
                <Link href="/blog" className="underline hover:opacity-50 transition-opacity duration-500">Blog</Link>
              </nav>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: LEGAL BAR
          Source Section ID: 65d10c6adcfabe1819ed4e3b
          Uses 'light' (Beige) theme according to data-section-theme
      */}
      <section 
        className="page-section bg-beige border-t border-olive-dark/10 py-10 px-[3.75vw]"
        data-theme="light"
      >
        <div className="max-w-[3000px] mx-auto flex flex-col items-center text-center space-y-6">
          
          {/* Policy Links: fe-block-49eacb6123c848b175ce */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.15em] font-bold text-olive-dark/60">
            <Link href="/privacy-policy" className="hover:text-olive-dark transition-colors">Privacy & Cookies Policy</Link>
            <Link href="/good-faith-estimate" className="hover:text-olive-dark transition-colors">Good Faith Estimate</Link>
            <Link href="/terms-conditions" className="hover:text-olive-dark transition-colors">Website Terms & Conditions</Link>
            <Link href="/disclaimer" className="hover:text-olive-dark transition-colors">Disclaimer</Link>
          </div>

          {/* Copyright: fe-block-19acbcfa27c4aaa642fd */}
          <div className="space-y-1">
            <p className="text-[10px] uppercase tracking-[0.1em] text-olive-dark/40">
              Website Template Credits: <a href="https://www.gobloomcreative.com/" target="_blank" className="underline">Go Bloom Creative</a>
            </p>
            <p className="text-[10px] uppercase tracking-[0.1em] text-olive-dark/40">
              All Rights Reserved © 2024 Your Business Name Here, LLC.
            </p>
          </div>
        </div>
      </section>

    </footer>
  );
}