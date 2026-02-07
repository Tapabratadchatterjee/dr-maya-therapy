'use client';
import { useState } from 'react';

interface AccordionProps {
  title: string;
  children: React.ReactNode;
  isFirst?: boolean;
  iconPlacement?: 'left' | 'right'; // Support for both FAQ and Background styles
}

export default function AccordionItem({ 
  title, 
  children, 
  isFirst, 
  iconPlacement = 'left' 
}: AccordionProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full group">
      
      {/* Top Divider: Only for the first item in the list */}
      {isFirst && (
        <div 
          className="w-full h-[1px] bg-charcoal/20" 
          aria-hidden="true" 
        />
      )}

      <div className="accordion-item">
        <h3>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`
              w-full flex items-center text-left focus:outline-none transition-colors duration-300 group-hover:text-sage
              ${iconPlacement === 'right' ? 'justify-between' : 'justify-start'}
            `}
            aria-expanded={isOpen}
            style={{
              paddingTop: '25px',
              paddingBottom: '25px',
            }}
          >
            {/* ICON CONTAINER: Left Placement (FAQ Style) */}
            {iconPlacement === 'left' && (
              <div className="relative w-3 h-3 mr-6 flex-shrink-0 flex items-center justify-center text-sage">
                {/* Horizontal Line */}
                <span className="absolute w-full h-[1.5px] bg-current"></span>
                {/* Vertical Line */}
                <span className={`absolute w-full h-[1.5px] bg-current transform transition-transform duration-300 ${isOpen ? 'rotate-0 opacity-0' : '-rotate-90 opacity-100'}`}></span>
              </div>
            )}

            {/* TITLE */}
            <span className="font-serif text-xl md:text-2xl text-charcoal group-hover:text-sage transition-colors tracking-tight">
              {title}
            </span>

            {/* ICON CONTAINER: Right Placement (Background/Service Style) */}
            {iconPlacement === 'right' && (
              <div className="relative w-4 h-4 ml-6 flex-shrink-0 flex items-center justify-center text-sage">
                 {/* Horizontal Line */}
                 <span className="absolute w-full h-[1.5px] bg-current"></span>
                 {/* Vertical Line */}
                 <span className={`absolute w-full h-[1.5px] bg-current transform transition-transform duration-300 ${isOpen ? 'rotate-0 opacity-0' : '-rotate-90 opacity-100'}`}></span>
              </div>
            )}
          </button>
        </h3>

        {/* CONTENT AREA: CSS Grid Transition for height animation */}
        <div
          className={`grid overflow-hidden transition-all duration-700 ease-sqs ${
            isOpen ? 'grid-rows-[1fr] opacity-100 pb-8' : 'grid-rows-[0fr] opacity-0 pb-0'
          }`}
          role="region"
        >
          <div className="min-h-0">
            <div className="font-sans text-[1.05rem] leading-relaxed max-w-2xl text-charcoal/80">
              {children}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Divider: Always visible */}
      <div 
        className="w-full h-[1px] bg-charcoal/20" 
        aria-hidden="true" 
      />
    </div>
  );
}