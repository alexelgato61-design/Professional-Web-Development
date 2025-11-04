import { Metadata } from 'next';
import { generateMetadata } from '../../lib/seo';

export const metadata: Metadata = generateMetadata('contact');

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}