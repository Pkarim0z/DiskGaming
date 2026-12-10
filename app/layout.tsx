import './styles.css';
import type { Metadata } from 'next';
import { LanguageCurrencyProvider } from '../components/LanguageCurrencyProvider';
import LanguageCurrencyControls from '../components/LanguageCurrencyControls';

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com').replace(/\/$/, '');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'DiskGaming | Gaming, à votre façon', template: '%s | DiskGaming' },
  description: 'Jeux PC, installations, disques externes et accessoires gaming. Explorez le catalogue DiskGaming.',
  openGraph: {
    title: 'DiskGaming | Gaming, à votre façon',
    description: 'Jeux PC, installations, disques externes et accessoires gaming.',
    siteName: 'DiskGaming',
    type: 'website',
    locale: 'fr_FR',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>
        <LanguageCurrencyProvider>
          <LanguageCurrencyControls />
          {children}
        </LanguageCurrencyProvider>
      </body>
    </html>
  );
}
