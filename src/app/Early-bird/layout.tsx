import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Early Bird Audit Offer | Free Company Secretary | Enterprise Ally 企業幫',
  description:
    'Early bird discount on Hong Kong statutory audit services, plus one year of basic company secretary service free. Contact Enterprise Ally on WhatsApp to claim the offer.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
