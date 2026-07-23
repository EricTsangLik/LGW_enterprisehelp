import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us | Enterprise Ally 企業幫',
  description: 'Get in touch with Enterprise Ally for professional company registration, accounting, and taxation services in Hong Kong. Free consultation available.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
