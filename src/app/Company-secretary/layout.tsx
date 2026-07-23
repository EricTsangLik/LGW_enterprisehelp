import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Company Secretary Services in HK | Enterprise Ally 企業幫',
  description: 'Ensure corporate compliance with our professional company secretary services in Hong Kong. We handle annual returns, business registration updates, and more.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
