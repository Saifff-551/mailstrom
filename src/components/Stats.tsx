'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, PenTool, Share2, Eye, Globe } from 'lucide-react';
import { Stats as StatsType } from '../utils/api';

interface StatsProps {
  stats: StatsType;
}

function AnimatedNumber({ value }: { value: number }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (value === 0) {
      setDisplayValue(0);
      return;
    }
    let start = 0;
    const end = value;
    const duration = 1200; // Duration of animation in ms
    const stepTime = 20; // 50fps
    const steps = duration / stepTime;
    const increment = Math.ceil(end / steps);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setDisplayValue(end);
        clearInterval(timer);
      } else {
        setDisplayValue(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [value]);

  return <>{displayValue.toLocaleString()}</>;
}

export default function Stats({ stats }: StatsProps) {
  const statCards = [
    {
      title: 'Emails Prepared',
      value: stats.emails_prepared,
      icon: Mail,
      color: 'text-electric-blue',
      glow: 'glow-blue',
      desc: 'Campaign emails drafts loaded'
    },
    {
      title: 'Petition Signatures',
      value: stats.petition_signatures,
      icon: PenTool,
      color: 'text-neon-purple',
      glow: 'glow-purple',
      desc: 'Supporters who signed'
    },
    {
      title: 'Campaign Shares',
      value: stats.campaign_shares,
      icon: Share2,
      color: 'text-electric-blue',
      glow: 'glow-blue',
      desc: 'Poster downloads & link shares'
    },
    {
      title: 'Daily Visitors',
      value: stats.daily_visitors,
      icon: Eye,
      color: 'text-neon-purple',
      glow: 'glow-purple',
      desc: 'Unique visits today'
    },
    {
      title: 'Countries Reached',
      value: stats.countries_reached,
      icon: Globe,
      color: 'text-white',
      glow: '',
      desc: 'Global citizen involvement'
    }
  ];

  return (
    <section className="py-20 px-4 relative max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-extrabold font-display mb-4">
          Live Campaign <span className="text-electric-blue text-glow-blue">Statistics</span>
        </h2>
        <div className="h-1 w-20 bg-gradient-to-r from-electric-blue to-neon-purple mx-auto rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`glass-card p-6 border border-white/5 relative overflow-hidden flex flex-col justify-between min-h-[160px] glass-card-hover ${card.glow}`}
            >
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-mono uppercase tracking-widest text-gray-500">
                  {card.title}
                </span>
                <Icon size={18} className={`${card.color}`} />
              </div>

              <div className="my-4">
                <span className="text-3xl font-extrabold font-display text-white">
                  <AnimatedNumber value={card.value} />
                </span>
              </div>

              <div>
                <p className="text-[10px] text-gray-500 font-sans leading-normal">
                  {card.desc}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
