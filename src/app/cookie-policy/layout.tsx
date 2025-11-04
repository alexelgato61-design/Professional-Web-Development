import { Metadata } from 'next';
import { generateMetadata } from '../../lib/seo';

export const metadata: Metadata = generateMetadata('cookie-policy');

export default function CookiePolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}