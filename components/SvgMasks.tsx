export default function SvgMasks() {
  return (
    <svg 
      className="absolute w-0 h-0 overflow-hidden pointer-events-none" 
      aria-hidden="true" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* ARCHED WINDOW MASK
            Used for: Hero Section, Bio Section, Service Cards
            Target ID: #arched-window
            Geometry: Top 1/3 is curved, Bottom 2/3 is straight. 
            Optimized for Portrait Images (2:3 or 3:4 aspect ratio).
        */}
        <clipPath id="arched-window" clipPathUnits="objectBoundingBox">
          <path d="M0.495,0 A0.505,0.336,0,0,0,0,0.329 V1 H1 V0.329 A0.505,0.336,0,0,0,0.495,0" />
        </clipPath>
        
        {/* CIRCLE MASK
            Used for: Accent decorations, Circular Avatars
            Target ID: #circle-mask
        */}
        <clipPath id="circle-mask" clipPathUnits="objectBoundingBox">
           <path d="M0.5,0 A0.5,0.5,0,1,1,0.5,1 A0.5,0.5,0,1,1,0.5,0" />
        </clipPath>
      </defs>
    </svg>
  );
}