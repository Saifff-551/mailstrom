'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs: FaqItem[] = [
    {
      question: "Is this official?",
      answer: "No. Project MailStorm is an independent, citizen-led public advocacy initiative. It is not affiliated with, sponsored by, or endorsed by any government agency or ministry. We use public contact details to help citizens exercise their democratic right to peaceful advocacy."
    },
    {
      question: "Are emails automatically sent?",
      answer: "Absolutely not. Your security and autonomy are our top priorities. Clicking 'Send Email Now' generates a draft containing pre-filled text and opens your default mail client (like Outlook, Mail, or Gmail). You review the text, edit it as you see fit, and manually click 'Send' in your own email client. No automated backend mailer is used."
    },
    {
      question: "Is participation voluntary?",
      answer: "Yes, participation is entirely voluntary. You can choose to take all actions, only some actions, or simply read the information. You can also completely customize the pre-filled email before sending it or change the fields in the petition."
    },
    {
      question: "What happens to my petition signature?",
      answer: "Your petition details (name, email, state, optional college/reason) are stored securely to demonstrate the collective scale of student and citizen interest in reform. We respect your privacy, will never sell your data, and use it strictly for campaign transparency."
    }
  ];

  return (
    <section className="py-20 px-4 relative max-w-3xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-extrabold font-display mb-4">
          Frequently Asked <span className="text-electric-blue text-glow-blue">Questions</span>
        </h2>
        <div className="h-1 w-20 bg-gradient-to-r from-electric-blue to-neon-purple mx-auto rounded-full"></div>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, idx) => {
          const isOpen = activeIndex === idx;
          return (
            <div 
              key={idx}
              className="glass-card overflow-hidden border border-white/5 bg-white/2"
            >
              <button
                onClick={() => setActiveIndex(isOpen ? null : idx)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none transition-colors duration-200 hover:bg-white/3 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <HelpCircle size={18} className="text-electric-blue flex-shrink-0" />
                  <span className="font-bold text-sm md:text-base text-white">{faq.question}</span>
                </div>
                <motion.div
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown size={18} className="text-gray-400" />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                  >
                    <div className="px-6 pb-6 pt-2 border-t border-white/5 text-xs md:text-sm text-gray-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
