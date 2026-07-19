'use client';

import { motion } from 'framer-motion';
import { Mail, PenTool, Share2 } from 'lucide-react';

interface HeroProps {
  emailsPrepared: number;
  petitionSignatures: number;
  onSendEmailClick: () => void;
}

export default function Hero({ emailsPrepared, petitionSignatures, onSendEmailClick }: HeroProps) {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-4 py-20 overflow-hidden bg-radial-glow">
      {/* Decorative Glow Blobs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-electric-blue/10 blur-[100px] pulse-glow-bg pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-72 h-72 rounded-full bg-neon-purple/10 blur-[100px] pulse-glow-bg pointer-events-none" style={{ animationDelay: '4s' }}></div>

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        {/* Active Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-electric-blue/30 bg-electric-blue/5 text-electric-blue text-xs uppercase tracking-widest font-mono mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-electric-blue animate-ping" />
          Active Civic Campaign
        </motion.div>

        {/* Large Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-7xl font-extrabold font-display tracking-tight mb-6 leading-tight"
        >
          Your Voice <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-neon-purple text-glow-blue">Matters.</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mb-12 font-sans font-light leading-relaxed px-2"
        >
          Make your voice heard through lawful and peaceful civic participation.
        </motion.p>

        {/* Action Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 mb-16 w-full sm:w-auto px-4"
        >
          <button 
            onClick={onSendEmailClick}
            className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl glow-button-blue text-black font-semibold text-base transition-all hover:scale-[1.03] active:scale-95 cursor-pointer"
          >
            <Mail size={18} />
            Send Email
          </button>
          <a 
            href="#petition-section"
            className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl glow-button-purple text-white font-semibold text-base transition-all hover:scale-[1.03] active:scale-95"
          >
            <PenTool size={18} />
            Sign Petition
          </a>
          <a 
            href="#share-section"
            className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl glass-card hover:bg-white/5 border border-white/10 text-white font-semibold text-base transition-all hover:border-white/20 active:scale-95"
          >
            <Share2 size={18} className="text-electric-blue" />
            Share Campaign
          </a>
        </motion.div>

        {/* Live Counters */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="grid grid-cols-2 gap-8 md:gap-16 border-t border-white/10 pt-8 w-full max-w-lg px-4"
        >
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold font-display text-electric-blue text-glow-blue">
              {emailsPrepared.toLocaleString()}
            </div>
            <div className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-widest font-mono mt-1">
              Emails Prepared
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold font-display text-neon-purple text-glow-purple">
              {petitionSignatures.toLocaleString()}
            </div>
            <div className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-widest font-mono mt-1">
              Petition Signers
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
