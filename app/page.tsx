import Link from "next/link";
import AccordionItem from "@/components/Accordion";

// --- DATA CONSTANTS (Clean Architecture) ---
const SERVICES = [
  {
    title: "Trauma & PTSD",
    desc: "Whether it’s a single incident or long-standing patterns, we work to stabilize your nervous system using EMDR and body-oriented techniques.",
    img: "/images/tra.webp" 
  },
  {
    title: "Anxiety & Panic",
    desc: "Move beyond managing symptoms. We explore the root of your perfectionism and internal pressure, helping you feel grounded in daily life.",
    img: "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?q=80&w=800&auto=format&fit=crop" 
  },
  {
    title: "Professional Burnout",
    desc: "For the high-achiever who feels disconnected. Therapy creates a space to slow down, reconnect, and develop sustainable ways of living.",
    img: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=800&auto=format&fit=crop" 
  }
];

const FAQS = [
  { q: "Do you offer in-person sessions?", a: "Yes. I offer in-person therapy from my office in Santa Monica (123th Street 45 W). The space is designed to be calm, grounding, and private, allowing you to step away from the noise of daily life." },
  { q: "Can we meet online?", a: "Absolutely. I provide secure, HIPAA-compliant telehealth sessions for clients located anywhere in California. This is a great option for busy professionals who need flexibility or travel frequently." },
  { q: "What is your approach to trauma?", a: "I integrate depth-oriented talk therapy with evidence-based methods like CBT, EMDR, and mindfulness. We pace the work carefully to ensure you feel safe and stabilized before diving deeper." },
  { q: "Do you take insurance?", a: "I am an out-of-network provider. This allows us to maintain complete privacy and autonomy in our work together. I can provide a Superbill for you to submit to your insurance for potential reimbursement." }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-sand text-charcoal selection:bg-sage selection:text-white relative">
      
      {/* =========================================
          SECTION 1: HERO (Mobile Fixed)
      ========================================= */}
      <section 
        className="page-section full-bleed-section bg-sand overflow-hidden min-h-[92vh] flex flex-col justify-center relative"
        data-section-id="hero"
      >
        <div className="content-wrapper px-[4vw] pt-24 md:pt-32 pb-10 md:pb-0 h-full flex-grow flex flex-col justify-center">
          
          {/* FIX APPLIED HERE: Added 'flex flex-col-reverse md:grid' to handle mobile stacking */}
          <div className="flex flex-col-reverse md:grid md:grid-cols-24 md:grid-rows-[repeat(20,minmax(0,1fr))] gap-10 md:gap-[20px] max-w-[1500px] mx-auto relative w-full h-full md:min-h-[800px]">
            
            {/* 1. HERO IMAGE */}
            <div className="w-full md:col-start-2 md:col-end-12 md:row-start-2 md:row-end-20 z-0 flex items-end">
              {/* Added h-[50vh] for mobile so image doesn't disappear */}
              <div className="relative w-full h-[50vh] md:h-full mask-arch overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1534068590799-09895a701e3e?q=80&w=2000&auto=format&fit=crop"
                  className="w-full h-full object-cover object-bottom transition-transform duration-[3s] hover:scale-105"
                  alt="Calm Santa Monica Coastline"
                  loading="eager"
                />
              </div>
            </div>

            {/* 2. TEXT CONTENT */}
            <div className="w-full md:col-start-13 md:col-end-25 md:row-start-6 md:row-end-16 z-10 flex flex-col justify-center items-center text-center mt-0 md:mt-0">
              
              <h2 className="font-sans font-bold text-sage uppercase tracking-[0.2em] text-[11px] md:text-xs mb-6 animate-fadeIn delay-100">
                Clinical Psychologist • Santa Monica, CA
              </h2>

              <h1 className="font-serif font-medium text-charcoal text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.1] tracking-tight mb-8 animate-fadeIn delay-200">
                Calm the chaos. <br />
                <span className="italic text-charcoal/60">Reconnect.</span>
              </h1>
              
              <p className="font-sans text-charcoal/80 text-[1.05rem] md:text-[1.2rem] leading-relaxed max-w-lg mx-auto mb-10 text-pretty animate-fadeIn delay-300">
                Therapy for <span className="font-bold text-charcoal">high-achievers</span> and <span className="font-bold text-charcoal">creatives</span> who feel functional on the outside, but exhausted on the inside.
              </p>
            
              <div className="animate-fadeIn delay-400">
                <Link 
                  href="/contact" 
                  className="btn-sage shadow-lg hover:shadow-xl transform hover:-translate-y-1 inline-block"
                >
                  Request Consultation
                </Link>
              </div>

            </div>

          </div>
        </div>
      </section>


      {/* =========================================
          SECTION 2: THE PROBLEM (Validation)
          Theme: White Clean
      ========================================= */}
      <section className="py-32 px-[4vw] bg-white border-y border-sand-dark">
        <div className="max-w-[1200px] mx-auto text-center">
          
          <div className="max-w-3xl mx-auto mb-20">
            <h2 className="font-serif text-[clamp(2rem,4vw,3.5rem)] text-charcoal leading-[1.2] mb-8">
              "You look like you have it <span className="italic text-sage">all together</span>."
            </h2>
            <div className="w-24 h-[1px] bg-sage mx-auto mb-8"></div>
            <p className="font-sans text-[1.1rem] md:text-[1.3rem] text-charcoal/70 leading-relaxed text-pretty">
              To the world, you are capable and driven. But internally, you might be struggling with constant worry, difficulty sleeping, or a sense that you are "bracing" for something to go wrong. 
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
             {/* Masking Image */}
             <div className="relative min-h-[400px] aspect-[4/5] overflow-hidden rounded-t-[100px] shadow-lg md:mt-0 bg-sand-dark">
                <img src="/images/st1.avif" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" alt="Woman looking reflective" />
             </div>
             {/* Chaos Image */}
             <div className="relative min-h-[400px] aspect-[4/5] overflow-hidden rounded-t-[100px] shadow-lg md:translate-y-16 bg-sand-dark">
                <img src="https://images.unsplash.com/photo-1628157588553-5eeea00af15c?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" alt="Abstract internal chaos" />
             </div>
             {/* Stillness Image */}
             <div className="relative min-h-[400px] aspect-[4/5] overflow-hidden rounded-t-[100px] shadow-lg md:mt-0 bg-sand-dark">
                <img src="https://images.unsplash.com/photo-1516302752625-fcc3c50ae61f?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" alt="Moment of stillness" />
             </div>
          </div>

        </div>
      </section>


      {/* =========================================
          SECTION 3: SERVICES (Solutions)
          Theme: Sand Dark
      ========================================= */}
      <section className="py-32 px-[4vw] bg-sand-dark">
        <div className="max-w-[1500px] mx-auto">
          
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 border-b border-charcoal/10 pb-8">
            <h2 className="font-serif text-[3.5rem] text-charcoal">
              Areas of Focus
            </h2>
            <Link href="/services" className="text-sage font-sans font-bold uppercase tracking-widest text-xs hover:text-charcoal transition-colors mb-4 md:mb-0">
              View All Services &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.map((service, i) => (
              <div key={i} className="group bg-sand p-8 hover:-translate-y-2 transition-transform duration-500 shadow-sm border-t-4 border-sage">
                <div className="w-full h-64 md:h-80 lg:h-96 aspect-square overflow-hidden mask-circle mb-8 opacity-90 group-hover:opacity-100 transition-opacity bg-sand-dark">
                   <img src={service.img} alt={service.title} className="w-full h-full object-cover" />
                </div>
                <h3 className="font-serif text-2xl text-charcoal mb-4 group-hover:text-sage transition-colors">{service.title}</h3>
                <p className="font-sans text-charcoal/70 leading-relaxed mb-8">{service.desc}</p>
                <Link href="/contact" className="inline-block border-b border-sage text-sage font-sans font-bold uppercase tracking-widest text-[10px] pb-1">
                  Learn More
                </Link>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* =========================================
          SECTION 4: BIO (Trust)
          Image: Full Color
      ========================================= */}
      <section className="relative py-32 px-[4vw] bg-charcoal text-sand overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none"></div>

        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center relative z-10">
           
           <div className="relative order-2 md:order-1">
              <div className="absolute top-[-20px] left-[-20px] w-full h-full border border-sage/40 rounded-t-[200px] z-0"></div>
              <div className="relative aspect-[3/4] mask-arch overflow-hidden z-10 shadow-2xl">
                <img 
                  src="/images/maya.png" 
                  className="w-full h-full object-cover" 
                  alt="Dr. Maya Reynolds" 
                />
              </div>
           </div>

           <div className="order-1 md:order-2">
              <h4 className="font-sans font-bold text-sage uppercase tracking-[0.2em] text-sm mb-6">
                About Dr. Maya Reynolds
              </h4>
              <h2 className="font-serif text-[3rem] md:text-[4rem] text-sand leading-[1.1] mb-8">
                A grounded space for <br/><span className="italic text-sage">deep healing.</span>
              </h2>
              <div className="space-y-6 text-sand/80 text-lg font-light leading-relaxed">
                <p>
                  I am a Licensed Clinical Psychologist based in Santa Monica. My practice is built on the belief that therapy works best when you feel respected, understood, and actively involved.
                </p>
                <p>
                  My office is designed to be a quiet, private sanctuary with natural light—a place where you can finally let your guard down. My goal isn't just symptom relief; it's helping you build resilience and a stronger relationship with yourself.
                </p>
              </div>
              
              <div className="mt-12 pt-8 border-t border-sand/20 flex gap-6 items-center">
                 <span className="font-serif italic text-2xl">Maya Reynolds, PsyD</span>
                 <span className="text-xs font-sans uppercase tracking-widest opacity-60">Lic #12345</span>
              </div>
           </div>

        </div>
      </section>


      {/* =========================================
          SECTION 5: OUR OFFICE (Visual Separation)
          Background: Sand Dark
      ========================================= */}
      <section className="py-32 px-[4vw] bg-sand-dark relative z-10">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          <div className="order-2 md:order-1">
            <h2 className="font-sans font-bold text-sage uppercase tracking-[0.2em] text-sm mb-6">
              The Space
            </h2>
            <h3 className="font-serif text-[clamp(2.5rem,4vw,3.5rem)] text-charcoal leading-[1.1] mb-8">
              A quiet sanctuary in <br/> <span className="italic text-sage">Santa Monica.</span>
            </h3>
            <div className="space-y-6 text-charcoal/80 text-[1.1rem] leading-relaxed">
              <p>
                Therapy works best when you feel safe enough to let your guard down. My office at <strong>123th Street 45 W</strong> is designed to be exactly that—a private, uncluttered space filled with natural light.
              </p>
              <p>
                Whether you choose in-person sessions or hybrid telehealth, the environment is curated to help you feel grounded from the moment you arrive. It’s not just a clinic; it’s a retreat from the noise of the outside world.
              </p>
            </div>
            
            <ul className="mt-8 space-y-4">
              {['Natural Light & Plants', 'Private & Soundproof', 'Easy Santa Monica Access'].map((item, i) => (
                <li key={i} className="flex items-center gap-4">
                  <div className="w-2 h-2 bg-sage rounded-full"></div>
                  <span className="font-sans text-charcoal text-sm uppercase tracking-widest">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="order-1 md:order-2 relative h-[600px] hover:scale-[1.01] transition-transform duration-700">
             <div className="absolute top-0 right-0 w-[85%] h-[80%] overflow-hidden rounded-tl-[100px] shadow-xl z-10">
               <img 
                 src="/images/office1.jpeg" 
                 alt="Calm therapy office seating area" 
                 className="w-full h-full object-cover"
               />
             </div>
             
             <div className="absolute bottom-0 left-0 w-[50%] h-[40%] overflow-hidden border-[6px] border-sand-dark shadow-2xl z-20">
               <img 
                 src="/images/office2.jpeg" 
                 alt="Natural light detail" 
                 className="w-full h-full object-cover"
               />
             </div>
          </div>

        </div>
      </section>


      {/* =========================================
          SECTION 6: FAQ (Logistics)
          Theme: White
      ========================================= */}
      <section className="py-32 px-[4vw] bg-white border-t border-sand-dark">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-[3rem] text-charcoal text-center mb-16">
            Common Questions
          </h2>

          <ul className="w-full">
            {FAQS.map((faq, i) => (
               <AccordionItem key={i} title={faq.q} isFirst={i === 0}>
                 <p>{faq.a}</p>
               </AccordionItem>
            ))}
          </ul>

        </div>
      </section>


      {/* =========================================
          SECTION 7: FINAL CTA (Action)
      ========================================= */}
      <section className="relative py-40 px-[4vw] bg-sage text-white text-center overflow-hidden">
        <div className="absolute inset-0 opacity-10">
           <img 
             src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop" 
             className="w-full h-full object-cover"
             alt="Office Sanctuary"
           />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto">
           <h2 className="font-serif text-[clamp(3rem,6vw,5rem)] leading-none mb-8">
             Start your journey <br/> toward <span className="italic text-sand">resilience.</span>
           </h2>
           <p className="font-sans text-xl opacity-90 mb-12 max-w-2xl mx-auto">
             If you’re looking for a therapist who combines practical tools with depth-oriented work, I’d love to hear from you.
           </p>
           <Link 
             href="/contact" 
             className="inline-block px-12 py-5 bg-sand text-charcoal font-sans font-bold uppercase tracking-widest text-xs hover:bg-white hover:scale-105 transition-all duration-300 rounded-sm shadow-xl"
           >
             Schedule Free Consultation
           </Link>
        </div>
      </section>

    </main>
  );
}