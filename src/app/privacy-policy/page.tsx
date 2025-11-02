import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import PrivacyPolicy from '@/components/PrivacyPolicy'

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cosmic-dark via-cosmic-purple-dark to-cosmic-dark">
      {/* Background Effects */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cosmic-purple-500/20 via-transparent to-transparent"></div>
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-cosmic-pink-500/10 via-transparent to-transparent"></div>
      
      <Navigation />
      <PrivacyPolicy />
      <Footer />
    </div>
  );
}