import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-cream overflow-hidden">
      {/* Fluid Engine Container
         Matches source padding: 6.6vmax vertical, 4vw horizontal
      */}
      <div className="flex flex-col md:grid md:grid-cols-24 gap-y-12 md:gap-y-0 py-[6.6vmax] px-[4vw] max-w-[3000px] mx-auto items-center">
        
        {/* IMAGE BLOCK: fe-block-de388d4c74d4750d3e40
            Desktop Grid Area: Row 2 / Col 2 to Row 23 / Col 12
        */}
        <div className="w-full md:col-start-2 md:col-end-12 flex justify-center items-center">
          <div 
            className="relative w-full aspect-[10/14] mask-arch overflow-hidden shadow-2xl bg-olive-dark/5 preFade"
            style={{ transitionDelay: '0.2s' }}
          >
             <img 
               src="https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/08197a74-c045-4a19-a7c9-0f85c1032bc4/daiga-ellaby-M2P08N9zi2k-unsplash.jpg"
               className="w-full h-full object-cover hover:scale-105"
               alt="Hero"
               loading="eager"
             />
          </div>
        </div>

        {/* CONTENT BLOCK: fe-block-24c20c58855ebc718b6b & e5508a89d148b437d113
            Desktop Grid Area: Col 13 to Col 25
        */}
        <div className="w-full md:col-start-14 md:col-end-25 flex flex-col items-center md:items-start text-center md:text-left">
          
          <div className="preFade" style={{ transitionDelay: '0.4s' }}>
            <h1 className="text-olive-dark mb-8 whitespace-pre-wrap">
              Live your life <br /> in full bloom
            </h1>
          </div>

          <div className="preFade" style={{ transitionDelay: '0.6s' }}>
            {/* Paragraph scale matched to source fluid-engine paragraph-2 scale */}
            <p className="text-[1.3rem] text-olive-dark leading-relaxed mb-12 max-w-lg">
              Therapy for Adults in Minneapolis, MN.
            </p>
          </div>

          <div className="preFade" style={{ transitionDelay: '0.8s' }}>
            <Link 
              href="/contact" 
              className="btn-lilac text-olive-dark border-olive-dark"
            >
              Connect with me
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}