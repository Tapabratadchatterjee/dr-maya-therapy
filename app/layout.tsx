import { Playfair_Display, Lato } from 'next/font/google';
import "./globals.css";
import Navbar from '../components/Navbar'; // Ensure this path is correct

// 1. Load Fonts
const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const lato = Lato({ 
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-lato',
  display: 'swap',
});

export const metadata = {
  title: 'Dr. Maya Reynolds | Psychologist in Santa Monica, CA',
  description: 'Licensed Clinical Psychologist specializing in trauma, anxiety, and burnout for high-achievers in Santa Monica and across California.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${lato.variable}`}>
      <body className="bg-sand text-charcoal antialiased">
        <Navbar />
        {children}
        
        {/* Simple Footer for completeness */}
        <footer className="bg-charcoal text-sand py-12 px-[4vw] text-center">
            <div className="max-w-[1500px] mx-auto grid md:grid-cols-2 gap-8 text-left">
                <div>
                    <h4 className="font-serif text-2xl mb-4">Dr. Maya Reynolds, PsyD</h4>
                    <p className="font-sans text-sm opacity-80">123th Street 45 W<br/>Santa Monica, CA 90401</p>
                </div>
                <div className="md:text-right">
                    <p className="font-sans text-sm opacity-80">© 2026 Dr. Maya Reynolds.<br/>All Rights Reserved.</p>
                </div>
            </div>
        </footer>
      </body>
    </html>
  );
}