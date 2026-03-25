import { ArrowRight } from "lucide-react";
import { Container } from "./ui/Container";
import { Section } from "./ui/Section";
import { Button } from "./ui/Button";

export function CTA() {
  return (
    <Section className="py-0!">
      <Container>
        <div className="relative rounded-3xl bg-indigo-600 overflow-hidden px-6 py-20 text-center md:px-20 md:py-24">
          {/* Background Pattern */}
          <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
            <div className="absolute top-0 left-0 w-96 h-96 bg-white/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/40 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
          </div>

          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white tracking-tight">
              Ready to supercharge your analytics?
            </h2>
            <p className="text-indigo-100 text-lg mb-10">
              Join 10,000+ companies using NeoSaaS to make better data-driven
              decisions today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-indigo-600 hover:bg-indigo-50 shadow-xl shadow-black/10"
              >
                Get Started for Free
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-white border-white/20 hover:bg-white/10"
              >
                Schedule Demo
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
