import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustSection from './components/TrustSection';
import WhyLoveIt from './components/WhyLoveIt';
import EmotionalSection from './components/EmotionalSection';
import HowItWorks from './components/HowItWorks';
import UrgencyBanner from './components/UrgencyBanner';
import OrderForm from './components/OrderForm';
import Footer from './components/Footer';
import StickyCTA from './components/StickyCTA';

function App() {
  const scrollToOrder = () => {
    const orderSection = document.getElementById('order-section');
    if (orderSection) {
      orderSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-purple-200">
      <Navbar scrollToOrder={scrollToOrder} />
      <Hero scrollToOrder={scrollToOrder} />
      <TrustSection />
      <WhyLoveIt />
      <UrgencyBanner />
      <HowItWorks />
      <EmotionalSection />
      <OrderForm id="order-section" />
      <Footer />
      <StickyCTA scrollToOrder={scrollToOrder} />
    </div>
  );
}

export default App;