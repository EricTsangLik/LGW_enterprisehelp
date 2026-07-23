import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Accounting & Bookkeeping Services HK | Enterprise Ally 企業幫',
  description: 'Expert accounting and bookkeeping services in Hong Kong. We handle your financial records, ensuring compliance and peace of mind for your business.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
