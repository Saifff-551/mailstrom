'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { PenTool, CheckCircle, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { submitPetition } from '../utils/api';

interface PetitionFormProps {
  onPetitionSigned: () => void;
}

export default function PetitionForm({ onPetitionSigned }: PetitionFormProps) {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    state: '',
    college: '',
    reason: '',
    confirmed: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [signed, setSigned] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.first_name || !formData.last_name || !formData.email || !formData.state) {
      setErrorMsg('Please fill in all required fields.');
      return;
    }

    if (!formData.confirmed) {
      setErrorMsg('Please confirm that your information is accurate.');
      return;
    }

    setIsSubmitting(true);
    try {
      await submitPetition(formData);
      
      // Fire confetti
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#00d2ff', '#bd00ff', '#ffffff']
      });

      setSigned(true);
      onPetitionSigned();
    } catch (err: any) {
      setErrorMsg(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const statesList = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 
    'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 
    'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 
    'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 
    'Uttarakhand', 'West Bengal', 'Delhi', 'Other'
  ];

  if (signed) {
    return (
      <section id="petition-section" className="py-20 px-4 max-w-2xl mx-auto text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-10 border border-green-500/20 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-400 to-emerald-500"></div>
          <div className="flex justify-center mb-6">
            <CheckCircle size={64} className="text-green-400 animate-bounce" />
          </div>
          <h2 className="text-3xl font-extrabold font-display mb-4 text-white">
            Thank you for participating.
          </h2>
          <p className="text-gray-400 mb-8 max-w-md mx-auto text-sm leading-relaxed">
            Your signature has been registered. Together, we are creating a strong collective voice for transparent education reform.
          </p>
          <button 
            onClick={() => {
              setSigned(false);
              setFormData({
                first_name: '',
                last_name: '',
                email: '',
                state: '',
                college: '',
                reason: '',
                confirmed: false
              });
            }}
            className="px-6 py-2.5 rounded-lg border border-white/10 hover:bg-white/5 text-xs font-mono uppercase tracking-widest transition-all cursor-pointer"
          >
            Sign Again
          </button>
        </motion.div>
      </section>
    );
  }

  return (
    <section id="petition-section" className="py-20 px-4 relative max-w-3xl mx-auto">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-neon-purple/5 blur-[120px] pointer-events-none"></div>

      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-extrabold font-display mb-4">
          Sign the <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-neon-purple text-glow-purple">Public Petition</span>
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
        <form onSubmit={handleSubmit} className="space-y-6">
          {errorMsg && (
            <div className="flex items-center gap-2 p-4 bg-soft-red/10 border border-soft-red/20 text-soft-red text-sm rounded-lg">
              <AlertCircle size={16} />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="first-name-input" className="block text-xs font-mono uppercase tracking-widest text-gray-400 mb-2">
                First Name *
              </label>
              <input 
                id="first-name-input"
                type="text" 
                required
                placeholder="First name"
                value={formData.first_name}
                onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                className="w-full glass-input px-4 py-3 rounded-lg text-sm"
              />
            </div>
            <div>
              <label htmlFor="last-name-input" className="block text-xs font-mono uppercase tracking-widest text-gray-400 mb-2">
                Last Name *
              </label>
              <input 
                id="last-name-input"
                type="text" 
                required
                placeholder="Last name"
                value={formData.last_name}
                onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                className="w-full glass-input px-4 py-3 rounded-lg text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="email-input" className="block text-xs font-mono uppercase tracking-widest text-gray-400 mb-2">
                Email Address *
              </label>
              <input 
                id="email-input"
                type="email" 
                required
                placeholder="name@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full glass-input px-4 py-3 rounded-lg text-sm"
              />
            </div>
            <div>
              <label htmlFor="state-select" className="block text-xs font-mono uppercase tracking-widest text-gray-400 mb-2">
                State *
              </label>
              <select 
                id="state-select"
                required
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                className="w-full glass-input px-4 py-3 rounded-lg text-sm bg-[#0f0f17] text-white"
              >
                <option value="" disabled>Select State</option>
                {statesList.map(st => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div>
              <label htmlFor="college-input" className="block text-xs font-mono uppercase tracking-widest text-gray-400 mb-2">
                College / Institution (Optional)
              </label>
              <input 
                id="college-input"
                type="text" 
                placeholder="Enter college or organization"
                value={formData.college}
                onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                className="w-full glass-input px-4 py-3 rounded-lg text-sm"
              />
            </div>

            <div>
              <label htmlFor="reason-input" className="block text-xs font-mono uppercase tracking-widest text-gray-400 mb-2">
                Reason for Signing (Optional)
              </label>
              <textarea 
                id="reason-input"
                rows={3}
                placeholder="Share your thoughts or why you believe education reform is needed"
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                className="w-full glass-input p-4 rounded-lg text-sm resize-none"
              />
            </div>
          </div>

          <div className="flex items-start gap-3">
            <input 
              id="confirm-accuracy-checkbox"
              type="checkbox" 
              checked={formData.confirmed}
              onChange={(e) => setFormData({ ...formData, confirmed: e.target.checked })}
              className="mt-1 w-4 h-4 rounded border-gray-300 text-neon-purple focus:ring-neon-purple bg-transparent cursor-pointer"
            />
            <label htmlFor="confirm-accuracy-checkbox" className="text-xs text-gray-400 leading-normal select-none cursor-pointer">
              I confirm this information is accurate and I consent to having my signature counted in the petition total.
            </label>
          </div>

          <div className="pt-4 text-center">
            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto px-10 py-4 rounded-xl glow-button-purple text-white font-bold flex items-center justify-center gap-2 mx-auto active:scale-95 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
            >
              <PenTool size={16} />
              {isSubmitting ? 'Signing...' : 'Sign Petition'}
            </button>
          </div>
        </form>
      </motion.div>
    </section>
  );
}
