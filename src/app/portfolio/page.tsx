import Navigation from '../../components/Navigation'
import Portfolio from '../../components/Portfolio'
import Footer from '../../components/Footer'

export const metadata = {
  title: 'Portfolio - Paguinas Web | Our Featured Projects',
  description: 'Discover our portfolio of successful projects. Professional websites, e-commerce, web applications and digital solutions that have transformed businesses.',
  keywords: 'web portfolio, completed projects, professional websites, web development, success stories',
}

export default function PortfolioPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Portfolio />
      <Footer />
    </div>
  )
}