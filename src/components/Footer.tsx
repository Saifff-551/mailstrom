'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, FileText, CheckCircle2, X } from 'lucide-react';

export default function Footer() {
  const [activeModal, setActiveModal] = useState<'privacy' | 'terms' | 'transparency' | null>(null);

  const closeModal = () => setActiveModal(null);

  const modalContent = {
    privacy: {
      title: 'Privacy Policy',
      icon: Shield,
      color: 'text-electric-blue',
      content: (
        <div className="space-y-4 text-sm text-gray-300 leading-relaxed">
          <p>We respect your privacy and are committed to protecting any information you share with us. Here is how we handle your data:</p>
          <h4 className="font-bold text-white text-base mt-4">1. Information Collection</h4>
          <p>For petition signers, we collect your Name, Email, State, and optional details (College, Reason). We do NOT collect or store your email address when you use the "Prepare Email" action, as that happens entirely on your local device.</p>
          <h4 className="font-bold text-white text-base">2. How We Use Data</h4>
          <p>Your details are strictly used to compile the campaign petition list to present to public representatives. We do not sell, rent, or distribute your email or personal information to third parties.</p>
          <h4 className="font-bold text-white text-base">3. Data Retention</h4>
          <p>We retain petition records only for the duration of the advocacy campaign. You may request to have your signature removed at any time by contacting our campaign desk.</p>
        </div>
      )
    },
    terms: {
      title: 'Terms of Service',
      icon: FileText,
      color: 'text-neon-purple',
      content: (
        <div className="space-y-4 text-sm text-gray-300 leading-relaxed">
          <p>By using Project MailStorm, you agree to the following terms and guidelines:</p>
          <h4 className="font-bold text-white text-base mt-4">1. Lawful Civic Participation</h4>
          <p>All interactions on this platform must remain peaceful, respectful, and lawful. You agree to use the pre-filled email utility to communicate genuine civic concerns and reforms, rather than spamming, harassment, or abuse.</p>
          <h4 className="font-bold text-white text-base">2. Accurate Information</h4>
          <p>You agree to provide true and accurate information (such as your real name and valid email address) when signing the public petition.</p>
          <h4 className="font-bold text-white text-base">3. Disclaimer</h4>
          <p>This utility is provided "as is" without warranty. We do not guarantee that public officials will reply, nor do we assume responsibility for the actions of individual users using our pre-filled templates.</p>
        </div>
      )
    },
    transparency: {
      title: 'Campaign Transparency',
      icon: CheckCircle2,
      color: 'text-green-400',
      content: (
        <div className="space-y-4 text-sm text-gray-300 leading-relaxed">
          <p>Project MailStorm is built on absolute transparency and open advocacy:</p>
          <h4 className="font-bold text-white text-base mt-4">1. Counter Mechanics</h4>
          <p>Our counters are tracked through simple triggers: "Emails Prepared" increments when you click "Send Email Now", and "Petition Signatures" increments only when a validated form submission completes.</p>
          <h4 className="font-bold text-white text-base">2. Public Contact Details</h4>
          <p>All email addresses (TO/CC) are gathered from official public directories of government education departments and ministries. No private or personal email addresses are targeted.</p>
          <h4 className="font-bold text-white text-base">3. Open Source & Safety</h4>
          <p>Our project separates the data gathering from the action: we write local drafts but leave the final send to the individual, ensuring no automated system can send emails on your behalf.</p>
        </div>
      )
    }
  };

  return (
    <footer className="border-t border-white/5 bg-[#08080C] py-12 px-4 mt-auto">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Brand */}
        <div className="text-center md:text-left">
          <span className="font-display font-extrabold text-xl tracking-wider text-white">
            PROJECT <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-neon-purple">MAILSTORM</span>
          </span>
          <p className="text-xs text-gray-500 mt-2 font-mono">
            Empowering collective civic action through design.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-6 text-xs font-mono text-gray-400">
          <button 
            onClick={() => setActiveModal('privacy')}
            className="hover:text-electric-blue transition-colors cursor-pointer"
          >
            Privacy Policy
          </button>
          <button 
            onClick={() => setActiveModal('terms')}
            className="hover:text-neon-purple transition-colors cursor-pointer"
          >
            Terms of Service
          </button>
          <button 
            onClick={() => setActiveModal('transparency')}
            className="hover:text-green-400 transition-colors cursor-pointer"
          >
            Campaign Transparency
          </button>
          <a 
            href="mailto:campaigns@mailstorm.civic" 
            className="hover:text-white transition-colors"
          >
            Contact
          </a>
        </div>

        {/* Copyright */}
        <div className="text-center md:text-right text-xs text-gray-600 font-mono">
          &copy; {new Date().getFullYear()} Project MailStorm. All rights reserved.
        </div>
      </div>

      {/* Modal Dialog */}
      <AnimatePresence>
        {activeModal && (() => {
          const config = modalContent[activeModal];
          const Icon = config.icon;
          return (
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
                className="glass-card w-full max-w-xl p-6 md:p-8 border border-white/10 relative overflow-hidden"
              >
                <button 
                  onClick={closeModal}
                  className="absolute top-4 right-4 text-gray-400 hover:text-white p-1 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>

                <div className="flex items-center gap-3 mb-6">
                  <Icon size={24} className={`${config.color}`} />
                  <h3 className="text-xl font-bold font-display text-white">{config.title}</h3>
                </div>

                <div className="max-h-[50vh] overflow-y-auto pr-2">
                  {config.content}
                </div>

                <div className="mt-8 pt-4 border-t border-white/5 text-right">
                  <button 
                    onClick={closeModal}
                    className="px-6 py-2.5 rounded-lg glow-button-blue text-black text-xs font-bold cursor-pointer"
                  >
                    I Understand
                  </button>
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </footer>
  );
}
