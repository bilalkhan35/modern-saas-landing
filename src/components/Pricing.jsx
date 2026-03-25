import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Container } from "./ui/Container";
import { Section } from "./ui/Section";
import { Button } from "./ui/Button";
import { GradientText } from "./ui/GradientText";
import { cn } from "../lib/utils";

const plans = [
  {
    name: "Starter",
    price: { monthly: "0", yearly: "0" },
    description: "Perfect for side projects and small teams.",
    features: [
      "Up to 1,000 events/mo",
      "Basic Analytics",
      "3 Team Members",
      "Community Support",
    ],
    cta: "Start for Free",
    popular: false,
  },
  {
    name: "Pro",
    price: { monthly: "49", yearly: "39" },
    description: "For growing companies that need deeper insights.",
    features: [
      "Up to 100,000 events/mo",
      "Advanced Funnels",
      "Unlimited Team Members",
      "Priority Support",
      "Custom Events",
    ],
    cta: "Get Started",
    popular: true,
  },
  {
    name: "Enterprise",
    price: { monthly: "199", yearly: "159" },
    description: "Advanced features and dedicated support.",
    features: [
      "Unlimited events",
      "SAML SSO",
      "Custom Retention",
      "Dedicated Success Manager",
      "SLA Guarantee",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

export function Pricing() {
  const [isYearly, setIsYearly] = useState(true);

  return (
    <Section id="pricing" className="bg-slate-900 border-t border-white/5">
      <Container>
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Simple, transparent <GradientText>Pricing</GradientText>
          </h2>
          <p className="text-slate-400 text-lg mb-8">
            Choose the plan that's right for you. Change plans or cancel at any
            time.
          </p>

          {/* Toggle */}
          <div className="flex items-center justify-center gap-4">
            <span
              className={cn(
                "text-sm font-medium transition-colors",
                !isYearly ? "text-white" : "text-slate-400",
              )}
            >
              Monthly
            </span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className="relative w-14 h-8 rounded-full bg-white/10 p-1 transition-colors hover:bg-white/20"
            >
              <motion.div
                className="w-6 h-6 rounded-full bg-indigo-500 shadow-lg"
                layout
                transition={{ type: "spring", stiffness: 700, damping: 30 }}
                animate={{ x: isYearly ? 24 : 0 }}
              />
            </button>
            <span
              className={cn(
                "text-sm font-medium transition-colors",
                isYearly ? "text-white" : "text-slate-400",
              )}
            >
              Yearly
              <span className="text-indigo-400 text-xs ml-1">(Save 20%)</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={cn(
                "relative p-8 rounded-3xl border bg-slate-900 flex flex-col",
                plan.popular
                  ? "border-indigo-500/50 shadow-2xl shadow-indigo-500/10 z-10 scale-105"
                  : "border-white/10 hover:border-white/20",
              )}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-indigo-500 text-white text-xs font-bold uppercase tracking-wide">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-lg font-bold text-white mb-2">
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-4xl font-bold">
                    ${isYearly ? plan.price.yearly : plan.price.monthly}
                  </span>
                  <span className="text-slate-400">/mo</span>
                </div>
                <p className="text-slate-400 text-sm">{plan.description}</p>
              </div>

              <div className="flex-1 space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-indigo-400 shrink-0" />
                    <span className="text-sm text-slate-300">{feature}</span>
                  </div>
                ))}
              </div>

              <Button
                variant={plan.popular ? "primary" : "outline"}
                className="w-full"
              >
                {plan.cta}
              </Button>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
