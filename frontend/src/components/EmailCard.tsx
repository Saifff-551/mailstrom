'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, Check } from 'lucide-react';
import templateData from '../app/email-template.json';
import { incrementStat } from '../utils/api';

interface EmailCardProps {
  onEmailPrepared: () => void;
}

export default function EmailCard({ onEmailPrepared }: EmailCardProps) {
  const [userName, setUserName] = useState('');
  const [emailBody, setEmailBody] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Initialize and update body template when userName changes
  useEffect(() => {
    const formattedName = userName.trim() || '[Your Name]';
    const body = templateData.bodyTemplate.replace('[User Name]', formattedName);
    setEmailBody(body);
  }, [userName]);

  const handleSendEmail = async () => {
    setIsSending(true);
    try {
      // 1. Increment emails prepared counter on the backend
      await incrementStat('emails_prepared');
      onEmailPrepared();

      // 2. Build mailto link
      const ccList = templateData.cc.join(',');
      const subject = encodeURIComponent(templateData.subject);
      const body = encodeURIComponent(emailBody);
      
      const mailtoUrl = `mailto:${templateData.to}?cc=${ccList}&subject=${subject}&body=${body}`;
      
      // 3. Open mail client
      window.location.href = mailtoUrl;

      // 4. Show local success feedback
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 5000);
    } catch (err) {
      console.error('Failed to prepare email:', err);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="email-section" className="py-20 px-4 relative max-w-4xl mx-auto">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-electric-blue/5 blur-[120px] pointer-events-none"></div>
      
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-extrabold font-display mb-4">
          Prepare <span className="text-electric-blue text-glow-blue">Email Action</span>
        </h2>
        <div className="h-1 w-20 bg-gradient-to-r from-electric-blue to-neon-purple mx-auto rounded-full"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
        className="glass-card p-6 md:p-10 relative overflow-hidden border-glow-neon"
      >
        <div className="mb-6">
          <p className="text-gray-300 text-base md:text-lg mb-2 font-medium">
            Clicking below opens your email app with a pre-filled message.
          </p>
          <p className="text-gray-500 text-sm md:text-base leading-relaxed">
            Review it, make any changes you wish, and send it if you agree with the content. No email is sent automatically.
          </p>
        </div>

        <div className="space-y-6">
          {/* User Name Input */}
          <div>
            <label htmlFor="user-name-input" className="block text-xs font-mono uppercase tracking-widest text-gray-400 mb-2">
              Your Name (For Signature)
            </label>
            <input 
              id="user-name-input"
              type="text" 
              placeholder="Enter your name" 
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="w-full glass-input px-4 py-3 rounded-lg text-white font-sans text-sm focus:ring-1 focus:ring-electric-blue"
            />
          </div>

          {/* Email Previews Field */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono text-gray-400">
            <div className="glass-card bg-white/2 p-3 rounded-lg border border-white/5">
              <span className="text-electric-blue">TO:</span> {templateData.to}
            </div>
            <div className="glass-card bg-white/2 p-3 rounded-lg border border-white/5 md:col-span-2 overflow-x-auto whitespace-nowrap">
              <span className="text-neon-purple">CC:</span> {templateData.cc.join(', ')}
            </div>
          </div>

          <div>
            <label htmlFor="email-body-input" className="block text-xs font-mono uppercase tracking-widest text-gray-400 mb-2">
              Subject: {templateData.subject}
            </label>
            <div className="block text-xs font-mono uppercase tracking-widest text-gray-400 mb-2">
              Email Body Preview (Editable)
            </div>
            <textarea 
              id="email-body-input"
              rows={8}
              value={emailBody}
              onChange={(e) => setEmailBody(e.target.value)}
              className="w-full glass-input p-4 rounded-lg text-white font-sans text-sm leading-relaxed resize-none focus:ring-1 focus:ring-electric-blue"
            />
          </div>

          {/* Action Trigger */}
          <div className="flex flex-col items-center gap-4 pt-2">
            <button 
              onClick={handleSendEmail}
              disabled={isSending}
              className="w-full sm:w-auto px-10 py-4 rounded-xl glow-button-blue text-black font-bold flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
            >
              {isSending ? 'Generating Link...' : 'Send Email Now'}
              <ArrowRight size={16} />
            </button>

            {showSuccess && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 text-green-400 bg-green-500/10 px-4 py-2.5 rounded-lg border border-green-500/20 text-sm font-medium"
              >
                <Check size={16} />
                Email prepared! Please verify and send the draft in your mail app.
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
