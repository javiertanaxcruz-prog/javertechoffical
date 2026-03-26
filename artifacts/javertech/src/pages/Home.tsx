import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { 
  Monitor, MessageSquareCode, MousePointerClick, Hourglass, 
  Wrench, Cpu, Share2, Search, Zap, PhoneCall, Code2, Target, ChevronDown, ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// --- Utility Components ---

function FadeIn({ children, delay = 0, className }: { children: React.ReactNode, delay?: number, className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionHeader({ title, subtitle }: { title: string, subtitle?: string }) {
  return (
    <div className="mb-16 md:mb-24">
      {subtitle && <p className="text-primary font-semibold tracking-wide uppercase mb-4">{subtitle}</p>}
      <h2 className="text-4xl md:text-6xl font-black tracking-tight">{title}</h2>
    </div>
  );
}

// --- Sections ---

function Hero() {
  return (
    <section id="top" className="relative pt-40 pb-20 md:pt-52 md:pb-32 px-6 overflow-hidden">
      {/* Background elegant gradient blob */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto text-center">
        <FadeIn>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 text-primary font-medium text-sm mb-8 border border-primary/10">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Taking on new clients
          </div>
        </FadeIn>
        
        <FadeIn delay={0.1}>
          <h1 className="text-6xl md:text-8xl lg:text-[7rem] font-black tracking-tighter leading-[1.05] mb-8 text-foreground max-w-5xl mx-auto">
            We Build Digital Products That <span className="text-primary">Dominate.</span>
          </h1>
        </FadeIn>
        
        <FadeIn delay={0.2}>
          <p className="text-xl md:text-2xl text-foreground/60 max-w-2xl mx-auto mb-12 leading-relaxed">
            Custom websites, high-converting landing pages, and AI tools crafted for businesses ready to lead their industry.
          </p>
        </FadeIn>
        
        <FadeIn delay={0.3} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" onClick={() => window.location.href = "mailto:javiertanaxcruz@gmail.com"}>
            Hire Us
          </Button>
          <Button size="lg" variant="outline" onClick={() => {
            document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth' });
          }}>
            View Our Work
          </Button>
        </FadeIn>
        
        <FadeIn delay={0.4}>
          <p className="mt-6 text-sm font-medium text-foreground/40">
            Websites starting at $99
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    { icon: Monitor, title: "Custom Websites", desc: "Pixel-perfect, insanely fast, and built to scale.", bullets: ["Modern frameworks", "Mobile optimized", "CMS Integration"] },
    { icon: MessageSquareCode, title: "AI Chatbots", desc: "Automate support and bookings 24/7.", bullets: ["Custom trained", "Lead generation", "Seamless handoff"] },
    { icon: MousePointerClick, title: "Landing Pages", desc: "Hyper-focused pages designed to convert traffic into revenue.", bullets: ["A/B Testing ready", "Copywriting included", "Analytics setup"] },
    { icon: Hourglass, title: "Waitlist Pages", desc: "Build massive hype before your product even launches.", bullets: ["Viral loops", "Email collection", "Countdown timers"] },
    { icon: Wrench, title: "Website Maintenance", desc: "Monthly support so you never have to worry about updates.", bullets: ["Security patches", "Content updates", "Uptime monitoring"] },
    { icon: Cpu, title: "AI Automation", desc: "Streamline your workflows with custom AI agents.", bullets: ["Email automation", "Data entry", "Social scheduling"] },
    { icon: Share2, title: "Social Media Setup", desc: "Professional branding across all your digital channels.", bullets: ["Profile optimization", "Banner design", "Bio copywriting"] },
    { icon: Search, title: "SEO Optimization", desc: "Rank higher on Google and capture organic intent.", bullets: ["Keyword research", "Technical SEO", "Speed optimization"] },
  ];

  return (
    <section id="services" className="py-24 md:py-32 px-6 bg-gray-50/50">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <SectionHeader title="Our Services." subtitle="What We Do" />
        </FadeIn>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <FadeIn key={i} delay={i * 0.05}>
              <div className="group bg-white p-8 rounded-3xl premium-shadow border border-black/5 hover:premium-shadow-hover hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
                <div className="w-12 h-12 rounded-2xl bg-primary/5 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <s.icon size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3">{s.title}</h3>
                <p className="text-foreground/60 mb-6 flex-grow">{s.desc}</p>
                <ul className="space-y-2">
                  {s.bullets.map((b, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm font-medium text-foreground/80">
                      <div className="w-1 h-1 rounded-full bg-primary" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function TechStack() {
  const stack = ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Framer Motion", "Node.js", "OpenAI", "Supabase", "Vercel"];
  
  return (
    <section className="py-20 px-6 border-y border-black/5 overflow-hidden">
      <div className="max-w-7xl mx-auto text-center">
        <FadeIn>
          <h3 className="text-xl md:text-2xl font-semibold mb-10 text-foreground/80">Powered by cutting-edge technology.</h3>
          <div className="flex flex-wrap justify-center gap-3 md:gap-4 max-w-4xl mx-auto">
            {stack.map((tech, i) => (
              <span 
                key={i} 
                className="px-5 py-2.5 rounded-full bg-white border border-black/5 premium-shadow text-sm md:text-base font-semibold hover:border-primary/20 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { num: "01", title: "Discovery", desc: "We deep dive into your business, goals, and target audience." },
    { num: "02", title: "We Build", desc: "Our team designs and develops your product with intense focus." },
    { num: "03", title: "You Review", desc: "We present the work and refine based on your feedback." },
    { num: "04", title: "We Launch", desc: "Your product goes live to dominate the market." },
  ];

  return (
    <section id="process" className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <SectionHeader title="How We Work." subtitle="Our Process" />
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Desktop connecting line */}
          <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-[2px] bg-black/5" />
          
          {steps.map((step, i) => (
            <FadeIn key={i} delay={i * 0.1} className="relative z-10">
              <div className="bg-white">
                <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center text-xl font-black mb-6 premium-shadow">
                  {step.num}
                </div>
                <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                <p className="text-foreground/60 leading-relaxed">{step.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  return (
    <section id="portfolio" className="py-24 md:py-32 px-6 bg-gray-50/50">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <SectionHeader title="Featured Work." subtitle="Portfolio" />
        </FadeIn>

        <FadeIn>
          <div className="bg-white rounded-[2.5rem] premium-shadow p-8 md:p-16 border border-black/5 relative overflow-hidden group">
            {/* Abstract visual element inside the card */}
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors duration-700" />
            
            <div className="max-w-2xl relative z-10">
              <div className="inline-block px-4 py-1.5 rounded-full bg-black text-white text-xs font-bold tracking-wider uppercase mb-6">
                Upcoming Launch
              </div>
              <h3 className="text-5xl md:text-7xl font-black tracking-tight mb-6">
                Gen-Z.
              </h3>
              <p className="text-xl md:text-2xl text-foreground/60 mb-10 leading-relaxed">
                An upcoming social media platform for young entrepreneurs to showcase their talents and get discovered without a degree or connections.
              </p>
              
              <Button 
                size="lg" 
                className="group/btn"
                onClick={() => window.open("https://gen-z-showcase--javiertanaxcruz.replit.app/", "_blank")}
              >
                Visit Site 
                <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function WhyUs() {
  const reasons = [
    { icon: Zap, title: "Fast Turnaround", desc: "We move at the speed of internet. No endless meetings, just rapid execution." },
    { icon: PhoneCall, title: "Direct Communication", desc: "You speak directly to the builders. No project managers playing telephone." },
    { icon: Code2, title: "Cutting Edge Tech", desc: "We build with modern frameworks that ensure your site is blazing fast." },
    { icon: Target, title: "Results Focused", desc: "We don't just make it look pretty. We engineer it to drive actual business." },
  ];

  return (
    <section className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <SectionHeader title="Why JaverTech." subtitle="The Advantage" />
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
          {reasons.map((r, i) => (
            <FadeIn key={i} delay={i * 0.1} className="flex gap-6">
              <div className="shrink-0 w-14 h-14 rounded-full bg-primary/5 text-primary flex items-center justify-center border border-primary/10">
                <r.icon size={28} />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">{r.title}</h3>
                <p className="text-foreground/60 text-lg leading-relaxed">{r.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 px-6 bg-primary text-white rounded-[3rem] mx-4 md:mx-10 my-10 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent pointer-events-none" />
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <FadeIn>
          <h2 className="text-5xl md:text-7xl font-black tracking-tight mb-8">
            Websites Starting at <span className="text-white/50">$99</span>
          </h2>
          <p className="text-xl md:text-3xl text-white/80 font-medium mb-12 leading-relaxed">
            Every project is different. We'll build a custom quote based on your exact goals and requirements.
          </p>
          <Button 
            size="lg" 
            variant="white"
            className="h-16 px-10 text-xl"
            onClick={() => window.location.href = "mailto:javiertanaxcruz@gmail.com"}
          >
            Get a Free Quote
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    { q: "How long does a project take?", a: "Most standard websites take 1-2 weeks. Complex platforms or apps can take 4-8 weeks. We'll give you a precise timeline during our kickoff call." },
    { q: "Do you offer revisions?", a: "Yes. We include 2 rounds of major revisions in all our standard packages to ensure you are 100% satisfied with the final product." },
    { q: "What do I need to get started?", a: "Just your ideas! If you have branding, logos, or copy, great. If not, our team can help generate everything from scratch." },
    { q: "Do you offer ongoing support?", a: "Absolutely. We offer monthly maintenance packages where we handle hosting, security updates, and content changes so you can focus on your business." },
    { q: "What makes JaverTech different from other agencies?", a: "10 years of experience distilled into a hyper-efficient process. We don't waste time on bloat. We build fast, premium, and conversion-focused products." },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 md:py-32 px-6">
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <SectionHeader title="Common Questions." subtitle="FAQ" />
        </FadeIn>

        <div className="space-y-4">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <FadeIn key={i} delay={i * 0.05}>
                <div 
                  className="border border-black/10 rounded-2xl overflow-hidden bg-white premium-shadow transition-all"
                >
                  <button
                    className="w-full px-6 py-6 text-left flex justify-between items-center focus:outline-none"
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                  >
                    <span className="text-lg md:text-xl font-bold pr-8">{faq.q}</span>
                    <ChevronDown 
                      className={cn("shrink-0 text-primary transition-transform duration-300", isOpen && "rotate-180")} 
                      size={24} 
                    />
                  </button>
                  <motion.div
                    initial={false}
                    animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-foreground/70 leading-relaxed text-lg border-t border-black/5 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function GenZBanner() {
  return (
    <section id="gen-z" className="bg-black text-white py-32 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <FadeIn>
          <h2 className="text-6xl md:text-[8rem] font-black tracking-tighter mb-8 leading-none">
            Enter <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-600">Gen-Z.</span>
          </h2>
          <p className="text-xl md:text-3xl text-gray-400 max-w-4xl mx-auto mb-12 leading-relaxed">
            We are building the ultimate social media platform for young entrepreneurs to showcase their talents, build their network, and get discovered without a degree or connections.
          </p>
          <Button 
            size="lg" 
            className="bg-white text-black hover:bg-gray-200 h-16 px-10 text-lg rounded-full"
            onClick={() => window.open("https://gen-z-showcase--javiertanaxcruz.replit.app/", "_blank")}
          >
            Join the Waitlist
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="py-32 px-6 text-center">
      <div className="max-w-4xl mx-auto">
        <FadeIn>
          <h2 className="text-5xl md:text-7xl font-black tracking-tight mb-10">
            Ready to Dominate?
          </h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button 
              size="lg" 
              className="h-14 px-8 text-lg"
              onClick={() => window.location.href = "mailto:javiertanaxcruz@gmail.com"}
            >
              Hire Us
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="h-14 px-8 text-lg"
              onClick={() => window.open("https://gen-z-showcase--javiertanaxcruz.replit.app/", "_blank")}
            >
              Join the Gen-Z Waitlist
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Services />
      <TechStack />
      <Process />
      <Portfolio />
      <WhyUs />
      <Pricing />
      <FAQ />
      <GenZBanner />
      <FinalCTA />
    </main>
  );
}
