import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

// Metadata (from your <head> tag)
export const metadata = {
  title: 'Deep Enterprises – Stationery and Online Services in Jharkhand',
  description: 'Deep Enterprises – Offering PAN card, Ration card, AEPS, Money transfer & all online services along with quality stationery products. Fast, secure & reliable service in Jharkhand.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Font Awesome */}
        <link 
          rel="stylesheet" 
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" 
        />
        {/* Google Fonts */}
        <link 
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body>
        <Header />
        <main>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}