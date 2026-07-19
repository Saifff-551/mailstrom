'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, X, ArrowRight } from 'lucide-react';
import templateData from '../app/email-template.json';
import { incrementStat } from '../utils/api';

interface EmailModalProps {
  isOpen: boolean;
  onClose: () => void;
  onEmailSent: () => void;
}

export default function EmailModal({ isOpen, onClose, onEmailSent }: EmailModalProps) {
  const [name, setName] = useState('');
  const [isPreparing, setIsPreparing] = useState(false);

  const handleProceed = async (withName: boolean) => {
    setIsPreparing(true);
    try {
      // 1. Increment emails prepared counter
      await incrementStat('emails_prepared');
      onEmailSent();

      // 2. Format name signature
      const signatureName = withName && name.trim() ? name.trim() : '';
      const body = templateData.bodyTemplate.replace('[User Name]', signatureName);

      // 3. Build Gmail Compose URL
      const ccList = templateData.cc.join(',');
      const subject = encodeURIComponent(templateData.subject);
      const encodedBody = encodeURIComponent(body);
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${templateData.to}&cc=${ccList}&su=${subject}&body=${encodedBody}`;

      // 4. Open Gmail Compose in a new tab
      window.open(gmailUrl, '_blank');
    } catch (err) {
      console.error('Failed to prepare email:', err);
    } finally {
      setIsPreparing(false);
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
        >
          <motion.div 
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            className="glass-card w-full max-w-md p-6 md:p-8 border border-white/10 relative overflow-hidden"
          >
            {/* Close Button */}
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-white p-1 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>

            {/* Icon Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-electric-blue/10 flex items-center justify-center text-electric-blue">
                <Mail size={20} />
              </div>
              <div>
                <h3 className="text-xl font-bold font-display text-white">Send Campaign Email</h3>
                <p className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">Target: Dharmendra Pradhan</p>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-gray-400 mb-6 leading-relaxed">
              This will open Gmail Compose in a new tab with the pre-filled letter. You can optionally sign your name below, or skip to send anonymously.
            </p>

            {/* Input Field */}
            <div className="space-y-4 mb-8">
              <div>
                <label htmlFor="modal-name-input" className="block text-xs font-mono uppercase tracking-widest text-gray-505 text-gray-400 mb-2">
                  Your Name (Optional)
                </label>
                <input 
                  id="modal-name-input"
                  type="text" 
                  autoFocus
                  placeholder="Enter your name to sign the email" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleProceed(true);
                  }}
                  className="w-full glass-input px-4 py-3 rounded-lg text-white font-sans text-sm focus:ring-1 focus:ring-electric-blue"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button 
                onClick={() => handleProceed(true)}
                disabled={isPreparing}
                className="flex-1 px-5 py-3.5 rounded-xl glow-button-blue text-black font-bold text-sm flex items-center justify-center gap-2 active:scale-95 cursor-pointer disabled:opacity-50"
              >
                {isPreparing ? 'Loading...' : 'Send with Name'}
                <ArrowRight size={14} />
              </button>

              <button 
                onClick={() => handleProceed(false)}
                disabled={isPreparing}
                className="flex-1 px-5 py-3.5 rounded-xl border border-white/10 hover:border-white/20 bg-white/3 hover:bg-white/5 text-white font-semibold text-sm transition-all active:scale-95 cursor-pointer disabled:opacity-50"
              >
                Skip and Send
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
