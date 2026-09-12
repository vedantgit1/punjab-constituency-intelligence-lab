import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Punjab Constituency Intelligence Lab (PCIL) | Decision-Grade Electoral Research',
  description: 'An evidence-first research environment for understanding Punjab electoral, demographic, geographic, public-opinion, issue and narrative landscape.',
  keywords: ['Punjab Politics', 'Electoral Intelligence', 'Constituency Research', 'Vidhan Sabha', 'Lok Sabha', 'ECI Form 20', 'Census Data Punjab'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#070B12] text-slate-100 antialiased selection:bg-amber-500/20 selection:text-amber-200">
        {children}
      </body>
    </html>
  );
}
