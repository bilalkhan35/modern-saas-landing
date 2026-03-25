import React from 'react';
import { motion } from 'framer-motion';
import { Container } from './ui/Container';
import { Section } from './ui/Section';
import { GradientText } from './ui/GradientText';
import { CheckCircle2 } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Connect your data source',
    description: 'Simply plug in your API key or use one of our 50+ pre-built integrations. We support everything from PostgreSQL to Stripe.',
  },
  {
    number: '02',
    title: 'Configure your dashboard',
    description: 'Drag and drop widgets to create the perfect view for your team. Customize colors, layouts, and data visualizations.',
  },
  {
    number: '03',
    title: 'Share insights instantly',
    description: 'Invite your team, set permissions, and start collaborating. Export reports or embed dashboards in your own app.',
  },
];

export function HowItWorks() {
  return (
    <Section id="process" className="bg-slate-900">
      <Container>
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            How it <GradientText>Works</GradientText>
          </h2>
          <p className="text-slate-400 text-lg">
            Get up and running in minutes, not days. No complex setup required.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-[2.5rem] left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent -z-10" />

          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 rounded-2xl bg-slate-900 border border-indigo-500/30 flex items-center justify-center text-2xl font-bold text-white mb-6 relative z-10 shadow-[0_0_15px_rgba(99,102,241,0.3)]">
                {step.number}
              </div>
              
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-slate-400 max-w-xs mx-auto">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
        
        {/* Additional Benefits List */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-4 gap-x-8 max-w-5xl mx-auto">
             {[
               "Unlimited Data History",
               "Custom Domain Support",
               "API Access",
               "SSO / SAML Login",
               "Export to CSV/PDF",
               "24/7 Priority Support"
             ].map((benefit, i) => (
               <div key={i} className="flex items-center gap-3">
                 <CheckCircle2 className="w-5 h-5 text-indigo-400 shrink-0" />
                 <span className="text-slate-300">{benefit}</span>
               </div>
             ))}
        </div>
      </Container>
    </Section>
  );
}
