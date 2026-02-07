import Link from "next/link";

const items = [
  { 
    title: "Self-Esteem", 
    img: "https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/166607b6-21a7-4e30-8c74-9c911c9f33fb/milles-studio-GU-Q4-SQFTg-unsplash.jpg",
    desc: "Building a strong sense of self-worth is key to living a fulfilled life. Let's work together to bolster your self-esteem."
  },
  { 
    title: "Relationships", 
    img: "https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/f53aed66-5bd9-43e0-b00b-3a3537fed68d/ori-song-LPbKfdQJS2E-unsplash.jpg",
    desc: "Navigating relationships can be complex. I'm here to guide you through these complexities to help you form healthier connections."
  },
  { 
    title: "Burnout", 
    img: "https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/515651b9-4001-47ae-8ca1-2a6ff8f2bef0/ivana-cajina--wn1PECo5-U-unsplash.jpg",
    desc: "Feeling overwhelmed by your career is more common than you think. Together, we'll identify strategies to manage and prevent burnout."
  }
];

export default function Specialties() {
  return (
    <section 
      className="py-[6.6vmax] px-[3.75vw] bg-cream text-center border-t border-olive-dark/10" 
      data-theme="white"
    >
      {/* Section Title: fe-block forensic mapping */}
      <h2 className="mb-20 text-olive-dark preFade font-serif text-[2.5rem] tracking-tight">
        My Specialties
      </h2>
      
      {/* user-items-list-simple: 3-column forensic grid */}
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-[20px] max-w-[1500px] mx-auto list-none p-0">
        {items.map((item, i) => (
          <li 
            key={i} 
            className="list-item flex flex-col items-center p-[20px] border border-olive-dark/5 group transition-all duration-1000 preFade"
            style={{ animationDelay: `${0.6 + (i * 0.1)}s` }}
          >
            {/* 1. TEXT CONTENT (Content-First Logic)
                Matches data-content-order="content-first" 
            */}
            <div className="list-item-content mb-10 text-left w-full">
              <div className="list-item-content__text-wrapper">
                <h3 className="list-item-content__title text-olive-dark font-serif text-[1.2rem] tracking-tight mb-4">
                  {item.title}
                </h3>
                
                <div className="list-item-content__description mb-8">
                   <p className="text-[0.9rem] leading-relaxed text-olive-dark">
                    {item.desc}
                  </p>
                </div>
                
                <Link 
                  href="/contact"
                  className="list-item-content__button inline-block text-[0.8rem] uppercase tracking-[0.2em] font-bold border-b border-olive-dark pb-1 hover:opacity-40 transition-opacity"
                >
                  Learn More
                </Link>
              </div>
            </div>

            {/* 2. MEDIA BLOCK (75% Width Constraint)
                Matches mediaWidth: 75% setting 
            */}
            <div className="list-item-media w-[75%] aspect-square flex justify-center items-center mt-auto">
              <div 
                className="relative w-full h-full mask-circle overflow-hidden bg-olive-dark/5 shadow-sm"
                data-animation-role="image"
              >
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[1.5s] group-hover:scale-110" 
                  loading="lazy"
                />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}