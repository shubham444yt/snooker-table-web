'use client';

import Navbar from '../components/Common/Navbar';
import Footer from '../components/Common/Footer';
import Hero from '../components/Home/Hero';
import Features from '../components/Home/Features';
import Facilities from '../components/Home/Facilities';
import CTA from '../components/Home/CTA';

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Features />
      <Facilities />
      <CTA />
      <Footer />
    </main>
  );
}

