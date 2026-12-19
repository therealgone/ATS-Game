import './globals.css';

export const metadata = {
  title: 'ATS முப்பெரும் விழா விளையாட்டுகள் · ATS Muperum Vizha Games',
  description: 'Register for the ATS Muperum Vizha games: 15 Relatives Team Game, the AED 5 Lucky Draw, 15 Relatives Team Game, Musical Cone and Find the Partner.',
  icons: { icon: '/img/favicon.png' },
};

export const viewport = {
  themeColor: '#2a0622',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="ta">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=Noto+Sans+Tamil:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
