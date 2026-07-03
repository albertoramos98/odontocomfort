import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Authority from './components/Authority';
import Specialties from './components/Specialties';
import Benefits from './components/Benefits';
import ConversionBanner from './components/ConversionBanner';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

function App() {
  return (
    <div className="min-h-screen bg-offwhite flex flex-col font-sans select-none antialiased">
      <Navbar />
      <main className="flex-grow">
        {/* Hero fold with immediate Google proof & direct scheduling */}
        <Hero />
        
        {/* Authority fold (Google reviews and patient volume proof) */}
        <Authority />
        
        {/* Core Services grid */}
        <Specialties />
        
        {/* Value perception benefits (Anxiety-free, quick scheduling) */}
        <Benefits />
        
        {/* Intermediate high-contrast conversion hook */}
        <ConversionBanner />
        
        {/* Secondary path form scheduling for low-friction leads */}
        <BookingForm />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
