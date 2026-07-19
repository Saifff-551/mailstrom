'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, PenTool, Share2, Compass, X } from 'lucide-react';

interface StickyActionBarProps {
  onSendEmailClick: () => void;
}

export default function StickyActionBar({ onSendEmailClick }: StickyActionBarProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
        setIsOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const actions = [
    { label: 'Send Email', icon: Mail, href: '#email-section', color: 'bg-electric-blue text-black' },
    { label: 'Sign Petition', icon: PenTool, href: '#petition-section', color: 'bg-neon-purple text-white' },
    { label: 'Share Campaign', icon: Share2, href: '#share-section', color: 'bg-white text-black' },
  ];

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed bottom-6 right-6 z-40 sm:hidden">
          {/* Menu Items */}
          <AnimatePresence>
            {isOpen && (
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                className="absolute bottom-16 right-0 mb-2 flex flex-col gap-2 items-end w-44"
              >
                {actions.map((act) => {
                  const Icon = act.icon;
                  return (
                    <a
                      key={act.label}
                      href={act.label === 'Send Email' ? undefined : act.href}
                      onClick={(e) => {
                        setIsOpen(false);
                        if (act.label === 'Send Email') {
                          e.preventDefault();
                          onSendEmailClick();
                        }
                      }}
                      className={`flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-2xl text-xs font-semibold tracking-wide border border-white/10 ${act.color} w-full cursor-pointer`}
                    >
                      <Icon size={14} />
                      {act.label}
                    </a>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main Floating Trigger Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-14 h-14 rounded-full flex items-center justify-center shadow-2xl bg-gradient-to-r from-electric-blue to-neon-purple text-white border border-white/20 active:scale-95 transition-transform cursor-pointer"
          >
            {isOpen ? <X size={20} /> : <Compass size={20} />}
          </button>
        </div>
      )}
    </AnimatePresence>
  );
}
