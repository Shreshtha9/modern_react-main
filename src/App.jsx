import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PurposeSection from './components/PurposeSection'
import FeaturesSection from './components/FeatureSection'
import ScheduleSection from './components/ScheduleSection'
import PricingSection from './components/PricingSection'
import TestimonialsSection from './components/TestimonialsSection'
import NewsletterSection from './components/NewsletterSection'
import Footer from './components/Footer'

import { MotionConfig } from 'framer-motion'

function App() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <div className="absolute -top-28 -left-28 w-[500px] h-[500px] bg-gradient-to-tr from-indigo-500/20 to-pink-500/20 rounded-full blur-[80px] -z-10"></div>
      <div className="overflow-hidden">
        <Navbar />
        <Hero />
        <PurposeSection />
        <FeaturesSection /> 
        <ScheduleSection />
        <PricingSection />
    
        <TestimonialsSection />
        <NewsletterSection />
        <Footer />
      </div>
    </main>
  )
}

export default App