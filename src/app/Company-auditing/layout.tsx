import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Hong Kong Tax & Auditing Services | Enterprise Ally 企業幫',
  description: 'Comprehensive tax advisory and auditing services for Hong Kong businesses. Maximize efficiency and stay compliant with Inland Revenue Department requirements.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
