import './globals.css';

export const metadata = {
  title: 'Nomad Intelligence | AI Étterem Automatizáció',
  description:
    'Digitalizálja éttermét és automatizálja növekedését AI-alapú megoldásokkal. QR kód menü, SEO weboldal, WhatsApp chatbot.',
  keywords:
    'étterem automatizáció, AI chatbot, QR menü, étterem weboldal, digitális menü, WhatsApp foglalás, Budapest, Magyarország',
  openGraph: {
    title: 'Nomad Intelligence | AI Étterem Automatizáció',
    description:
      'Digitalizálja éttermét és automatizálja növekedését AI-alapú megoldásokkal.',
    type: 'website',
    locale: 'hu_HU',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="hu">
      <body>{children}</body>
    </html>
  );
}
