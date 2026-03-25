import React from "react";
import { motion } from "framer-motion";
import { Container } from "./ui/Container";
import { Section } from "./ui/Section";
import { GradientText } from "./ui/GradientText";

const testimonials = [
  {
    quote:
      "NeoSaas has completely transformed how we analyze our user data. The insights are deeper and faster than anything else on the market.",
    author: "Sarah Johnson",
    role: "Product Manager at TechFlow",
    avatar: "S",
  },
  {
    quote:
      "The security features are top-notch. We were able to get SOC2 compliant in record time thanks to their built-in controls.",
    author: "Michael Chen",
    role: "CTO at SecureScale",
    avatar: "M",
  },
  {
    quote:
      "I've used every analytics tool out there, and this is by far the most intuitive. My whole team loves using it.",
    author: "Emily Davis",
    role: "Head of Growth at UpStart",
    avatar: "E",
  },
  {
    quote:
      "The instant integration saved us weeks of engineering time. It just works, right out of the box.",
    author: "James Wilson",
    role: "Lead Engineer at DevCorp",
    avatar: "J",
  },
  {
    quote:
      "Incredible support team. They helped us set up a custom dashboard that tracks exactly what we need.",
    author: "Lisa Anderson",
    role: "Director of Ops at FlowState",
    avatar: "L",
  },
  {
    quote:
      "Data privacy was our biggest concern, and NeoSaaS handles it perfectly. We sleep better at night knowing our user data is safe.",
    author: "David Kim",
    role: "Founder at PrivacyFirst",
    avatar: "D",
  },
];

export function Testimonials() {
  return (
    <Section id="testimonials" className="bg-slate-900/50">
      <Container>
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Loved by <GradientText>Builders</GradientText>
          </h2>
          <p className="text-slate-400 text-lg">
            Join thousands of teams who rely on NeoSaas to understand their
            users.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="p-8 rounded-2xl bg-slate-900 border border-white/10 hover:border-indigo-500/30 transition-all shadow-lg hover:shadow-indigo-500/10"
            >
              <div className="mb-6 text-indigo-400">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="inline-block text-yellow-400">
                    &#9733;
                  </span>
                ))}
              </div>
              <p className="text-lg text-slate-300 mb-6 italic">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center font-bold text-indigo-400">
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">
                    {testimonial.author}
                  </h4>
                  <p className="text-xs text-slate-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
