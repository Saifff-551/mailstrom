'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Copy, Check, Sparkles } from 'lucide-react';
import { incrementStat, generatePoster } from '../utils/api';

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      className="lucide lucide-instagram"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}


interface ShareCardProps {
  onShareCompleted: () => void;
}

export default function ShareCard({ onShareCompleted }: ShareCardProps) {
  const [copied, setCopied] = useState(false);
  const [posterImage, setPosterImage] = useState('/poster.png');
  const [campaignCaption, setCampaignCaption] = useState(
    "I am taking action for education reforms and student rights! Join me, review and send your pre-filled email, and sign the petition. Your voice matters. ⚡\n\nParticipate here: https://mailstorm.civic\n\n#EducationReform #ProjectMailStorm #YouthVoice #YourVoiceMatters"
  );
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateAIPoster = async () => {
    setIsGenerating(true);
    try {
      const data = await generatePoster();
      setPosterImage(data.image);
      setCampaignCaption(data.caption);
    } catch (err) {
      console.error('Failed to generate AI poster:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyCaption = async () => {
    try {
      await navigator.clipboard.writeText(campaignCaption);
      setCopied(true);
      
      // Increment share counter
      await incrementStat('campaign_shares');
      onShareCompleted();
      
      setTimeout(() => setCopied(false), 3000);
    } catch (err) {
      console.error('Failed to copy text:', err);
    }
  };

  const handleDownloadPoster = async () => {
    try {
      // Trigger native download
      const link = document.createElement('a');
      link.href = posterImage;
      link.download = posterImage.startsWith('data:image/svg+xml') 
        ? 'mailstorm-campaign-poster.svg' 
        : 'mailstorm-campaign-poster.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Increment share counter
      await incrementStat('campaign_shares');
      onShareCompleted();
    } catch (err) {
      console.error('Failed to download image:', err);
    }
  };

  const handleInstagramShare = () => {
    const now = Date.now();
    window.location.href = 'instagram://';
    
    // Increment share counter
    incrementStat('campaign_shares').then(() => onShareCompleted()).catch(() => {});

    setTimeout(() => {
      if (Date.now() - now < 1500) {
        window.open('https://www.instagram.com', '_blank');
      }
    }, 1000);
  };

  return (
    <section id="share-section" className="py-20 px-4 relative max-w-4xl mx-auto">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-neon-purple/5 blur-[120px] pointer-events-none"></div>

      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-extrabold font-display mb-4">
          Share <span className="text-neon-purple text-glow-purple">the Campaign</span>
        </h2>
        <div className="h-1 w-20 bg-gradient-to-r from-electric-blue to-neon-purple mx-auto rounded-full"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
        className="glass-card p-6 md:p-10 border border-white/5 bg-white/2"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Campaign Poster Preview */}
          <div className="flex flex-col items-center">
            <div className={`relative group rounded-xl overflow-hidden border ${isGenerating ? 'border-electric-blue animate-pulse' : 'border-white/10'} glow-purple max-w-[280px]`}>
              <img 
                src={posterImage} 
                alt="Campaign Poster Preview" 
                className="w-full h-auto object-cover aspect-[4/5] group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent flex items-end justify-center p-4">
                <span className="text-[10px] font-mono tracking-widest text-electric-blue bg-black/60 px-3 py-1 rounded-full border border-electric-blue/20">
                  {isGenerating ? 'GENERATING AI...' : 'CAMPAIGN POSTER'}
                </span>
              </div>
            </div>
            <p className="text-xs text-gray-500 font-mono mt-3">Ready for Instagram Stories / Posts</p>
          </div>

          {/* Action Columns */}
          <div className="flex flex-col justify-center space-y-6">
            <div>
              <h3 className="text-xl font-bold font-display text-white mb-2">
                Help more people discover the campaign.
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed mb-6">
                Publishing directly to social media isn't automated due to platform rules. Download the poster, copy our campaign caption, and share it on Instagram to make your voice heard.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <button 
                onClick={handleGenerateAIPoster}
                disabled={isGenerating}
                className="flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl border border-electric-blue bg-electric-blue/5 hover:bg-electric-blue hover:text-black text-electric-blue transition-all active:scale-95 font-semibold text-sm cursor-pointer disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <span className="w-4 h-4 rounded-full border-2 border-electric-blue border-t-transparent animate-spin" />
                    Generating AI Poster...
                  </>
                ) : (
                  <>
                    <Sparkles size={16} />
                    Generate Resignation Poster (AI)
                  </>
                )}
              </button>

              <button 
                onClick={handleDownloadPoster}
                disabled={isGenerating}
                className="flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl border border-white/10 hover:border-white/20 bg-white/3 hover:bg-white/5 text-white transition-all active:scale-95 font-semibold text-sm cursor-pointer disabled:opacity-50"
              >
                <Download size={16} />
                Download Campaign Poster
              </button>

              <button 
                onClick={handleCopyCaption}
                className="flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl border border-white/10 hover:border-white/20 bg-white/3 hover:bg-white/5 text-white transition-all active:scale-95 font-semibold text-sm relative overflow-hidden cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check size={16} className="text-green-400" />
                    <span className="text-green-400">Caption Copied ✔</span>
                  </>
                ) : (
                  <>
                    <Copy size={16} />
                    Copy Share Caption
                  </>
                )}
              </button>

              <button 
                onClick={handleInstagramShare}
                className="flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl glow-button-purple text-white transition-all active:scale-95 font-semibold text-sm cursor-pointer"
              >
                <InstagramIcon size={16} />
                Open Instagram
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Copy notification toast */}
      <AnimatePresence>
        {copied && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 glass-card bg-black/90 border border-[#bd00ff]/30 px-6 py-3 rounded-full flex items-center gap-2 shadow-2xl"
          >
            <Check size={16} className="text-[#bd00ff]" />
            <span className="text-sm font-mono text-white">Caption Copied ✔</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
