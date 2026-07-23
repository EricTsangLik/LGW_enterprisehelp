import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Hong Kong Company Registration | Enterprise Ally 企業幫',
  description: 'Professional Hong Kong company formation and registration services. Fast, reliable, and compliant with all local regulations. Start your business today with Enterprise Ally.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
