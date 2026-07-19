'use client';

import { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import EmailModal from '../components/EmailModal';
import ShareCard from '../components/ShareCard';
import PetitionForm from '../components/PetitionForm';
import FAQ from '../components/FAQ';
import Footer from '../components/Footer';
import StickyActionBar from '../components/StickyActionBar';
import { getStats, incrementStat, Stats as StatsType } from '../utils/api';

export default function Home() {
  const [stats, setStats] = useState<StatsType>({
    emails_prepared: 0,
    petition_signatures: 0,
    campaign_shares: 0,
    daily_visitors: 0,
    countries_reached: 0
  });
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

  const loadStats = async () => {
    try {
      const data = await getStats();
      setStats(data);
    } catch (e) {
      console.error('Failed to load stats:', e);
    }
  };

  useEffect(() => {
    loadStats();
    
    // Log daily visitor on page mount
    incrementStat('daily_visitors').then(() => {
      loadStats();
    }).catch((err) => {
      console.warn('Could not register visitor count:', err);
    });
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col bg-[#0B0B0F] overflow-x-hidden selection:bg-[#bd00ff] selection:text-white">
      {/* Decorative Grid Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f2e_1px,transparent_1px),linear-gradient(to_bottom,#1f1f2e_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none"></div>

      {/* Main Single Page Sections */}
      <main className="flex-grow">
        <Hero 
          emailsPrepared={stats.emails_prepared} 
          petitionSignatures={stats.petition_signatures} 
          onSendEmailClick={() => setIsEmailModalOpen(true)}
        />
        
        <div className="relative z-10 border-t border-white/5 bg-gradient-to-b from-[#0B0B0F] via-[#0D0D14] to-[#0B0B0F]">
          <Stats stats={stats} />
          
          <div className="border-t border-white/5">
            <ShareCard onShareCompleted={loadStats} />
          </div>
          
          <div className="border-t border-white/5 bg-gradient-to-b from-[#0B0B0F] to-[#06060A]">
            <PetitionForm onPetitionSigned={loadStats} />
          </div>
          
          <div className="border-t border-white/5">
            <FAQ />
          </div>
        </div>
      </main>

      <Footer />

      {/* Email Prompt Modal overlay */}
      <EmailModal 
        isOpen={isEmailModalOpen} 
        onClose={() => setIsEmailModalOpen(false)} 
        onEmailSent={loadStats} 
      />

      {/* Floating Bottom Navigator for mobile */}
      <StickyActionBar onSendEmailClick={() => setIsEmailModalOpen(true)} />
    </div>
  );
}
