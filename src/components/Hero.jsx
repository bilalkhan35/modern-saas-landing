import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "./ui/Button";
import { Container } from "./ui/Container";
import { GradientText } from "./ui/GradientText";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none select-none">
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-indigo-500/20 rounded-full blur-[100px]" />
        <div className="absolute top-40 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[100px]" />
      </div>

      <Container className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-indigo-300 mb-8 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            <span>v2.0 is now live</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 text-white">
            Analytics that <br className="hidden md:block" />
            <GradientText>Drive Growth</GradientText>
          </h1>

          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Beautifully designed analytics for modern SaaS. Get deep insights
            into your users without compromising their privacy or performance.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="group">
              Start for free
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="secondary">
              View Live Demo
            </Button>
          </div>

          {/* Dashboard Mockup / Visual */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="mt-20 relative mx-auto max-w-5xl"
          >
            <div className="rounded-xl bg-slate-900 border border-white/10 shadow-2xl shadow-indigo-500/20 overflow-hidden aspect-[16/9] ring-1 ring-white/10">
              {/* Fake UI Header */}
              <div className="h-10 border-b border-white/10 bg-white/5 flex items-center px-4 gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/20" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                <div className="w-3 h-3 rounded-full bg-green-500/20" />
              </div>
              {/* Dashboard Image */}
              <div className="relative h-full w-full bg-slate-950">
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop"
                  alt="Analytics Dashboard"
                  className="w-full h-full object-cover opacity-90"
                />

                {/* Floating Elements / Overlay to make it pop */}
                <div className="absolute top-10 right-10 w-64 p-4 rounded-xl bg-slate-900/90 backdrop-blur-md border border-white/10 shadow-2xl transform rotate-[-5deg] hover:rotate-0 transition-transform duration-500 hidden md:block">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-white font-bold text-sm">
                      Real-time Users
                    </span>
                    <span className="flex items-center text-emerald-400 text-xs gap-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />{" "}
                      +24%
                    </span>
                  </div>
                  <div className="h-24 w-full bg-indigo-500/10 rounded-lg flex items-end justify-between p-2 gap-1">
                    {[40, 60, 45, 70, 50, 80, 65].map((h, i) => (
                      <div
                        key={i}
                        className="w-full bg-indigo-500 rounded-t-sm"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
              {/* Overlay Gradient to fade out bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
