import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, ShieldCheck, Zap, Globe, Users, Database } from 'lucide-react';
import { Container } from './ui/Container';
import { Section } from './ui/Section';
import { GradientText } from './ui/GradientText';
import { cn } from '../lib/utils';

const features = [
  {
    title: 'Real-time Analytics',
    description: 'Monitor your data in real-time with our blazing fast dashboard engine.',
    icon: BarChart3,
    className: 'md:col-span-2',
    color: 'from-indigo-500/20 to-indigo-500/5',
  },
  {
    title: 'Bank-grade Security',
    description: 'Enterprise-level security with SOC2 compliance and end-to-end encryption.',
    icon: ShieldCheck,
    className: 'md:col-span-1',
    color: 'from-emerald-500/20 to-emerald-500/5',
  },
  {
    title: 'Global Edge Network',
    description: 'Data served from 300+ edge locations for sub-millisecond latency.',
    icon: Globe,
    className: 'md:col-span-1',
    color: 'from-orange-500/20 to-orange-500/5',
  },
  {
    title: 'Instant Integration',
    description: 'Connect with your favorite tools in seconds. No coding required.',
    icon: Zap,
    className: 'md:col-span-2',
    color: 'from-purple-500/20 to-purple-500/5',
  },
  {
    title: 'Team Collaboration',
    description: 'Built for teams. Share dashboards and insights with granular permissions.',
    icon: Users,
    className: 'md:col-span-1',
    color: 'from-pink-500/20 to-pink-500/5',
  },
  {
    title: 'Smart Database',
    description: 'Automatic data warehousing and optimization for your scale.',
    icon: Database,
    className: 'md:col-span-2',
    color: 'from-cyan-500/20 to-cyan-500/5',
  },
];

export function Features() {
  return (
    <Section id="features" className="bg-slate-900/50">
      <Container>
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Everything you need to <GradientText>scale</GradientText>
          </h2>
          <p className="text-slate-400 text-lg">
            Powerful features built for modern SaaS teams. scalable, secure, and easy to use.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className={cn(
                "group relative p-8 rounded-3xl border border-white/10 bg-slate-900 overflow-hidden",
                feature.className
              )}
            >
              {/* Background Gradient */}
              <div className={cn(
                "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                feature.color
              )} />
              
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-6 h-6 text-slate-300 group-hover:text-white transition-colors" />
                </div>
                
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-slate-400 group-hover:text-slate-300 transition-colors">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
