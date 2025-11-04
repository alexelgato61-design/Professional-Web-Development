import { Metadata } from 'next';
import Navigation from '../../components/Navigation'
import Portfolio from '../../components/Portfolio'
import Footer from '../../components/Footer'
import StructuredData from '../../components/StructuredData';
import { generateMetadata } from '../../lib/seo';

export const metadata: Metadata = generateMetadata('portfolio');

export default function PortfolioPage() {
  return (
    <>
      <StructuredData pageKey="portfolio" />
      <div className="min-h-screen">
        <Navigation />
        <Portfolio />
        <Footer />
      </div>
    </>
  )
}