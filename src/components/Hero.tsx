import { useEffect, useRef, useState } from 'react';
import { MessageCircle, Phone, ChevronDown, Star, BookOpen, Users, Award } from 'lucide-react';

const WHATSAPP_NUMBER = '919347552403';
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hello Vaishnavi Ma'am, I am interested in enrolling for tuition classes. Could you please provide more details regarding the classes, timings, and admission process?"
);

function CounterItem({ target, suffix, label, icon: Icon }: {
  target: number; suffix: string; label: string; icon: React.ElementType;
}) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(current));
    }, duration / steps);
    return () => clearInterval(timer);
  }, [started, target]);

  return (
    <div ref={ref} className="flex flex-col items-center p-6 glass-card rounded-2xl group hover:scale-105 transition-transform duration-300">
      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-600 to-primary-400 flex items-center justify-center mb-4 shadow-lg group-hover:shadow-primary-400/40 transition-shadow duration-300">
        <Icon className="w-7 h-7 text-white" />
      </div>
      <div className="text-4xl font-bold font-display text-primary-700 dark:text-primary-400">
        {count}{suffix}
      </div>
      <div className="text-sm text-gray-500 dark:text-gray-400 mt-1 font-medium text-center">{label}</div>
    </div>
  );
}

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 hero-gradient opacity-95" />
      <div className="absolute inset-0 bg-hero-pattern opacity-30" />

      {/* Decorative blobs */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary-400/20 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl animate-pulse-slow animate-delay-300" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-500/10 rounded-full blur-3xl" />

      <div className="relative container-max section-padding pt-28 pb-16">
        <div className="max-w-3xl mx-auto text-center">
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 rounded-full px-4 py-2 text-white/90 text-sm font-medium mb-6">
              <Star className="w-4 h-4 text-accent-300 fill-accent-300" />
              Professional Home Tutor & Academic Mentor
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4">
              Vaishnavi
              <span className="block text-accent-300">Sripada</span>
            </h1>

            <p className="text-xl text-white/80 font-medium mb-4 italic">
              "Empowering Students Through Knowledge, Confidence, and Consistent Excellence."
            </p>

            <p className="text-white/70 text-base leading-relaxed mb-8 max-w-xl mx-auto">
              I am a passionate educator dedicated to helping students achieve academic success through personalized teaching methods, conceptual understanding, and student-focused learning approaches.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center gap-4 mb-10">
              <a
                href="tel:+919347552403"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-primary-700 font-bold rounded-xl hover:bg-accent-50 transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
              >
                <Phone className="w-5 h-5" />
                Contact Now
              </a>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-green-500 hover:bg-green-400 text-white font-bold rounded-xl transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Me
              </a>
            </div>

            {/* Floating badges */}
            <div className="flex flex-wrap justify-center gap-4">
              <div className="bg-white/15 backdrop-blur-sm border border-white/25 rounded-2xl px-5 py-3 flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                <span className="text-sm font-semibold text-white">Available for Classes</span>
              </div>

              <div className="bg-accent-500/80 backdrop-blur-sm border border-accent-400/30 rounded-2xl px-5 py-3">
                <span className="text-white font-bold">4+ Years</span>
                <span className="text-white/80 text-sm ml-1">Teaching Experience</span>
              </div>

              <div className="bg-primary-600/80 backdrop-blur-sm border border-primary-400/30 rounded-2xl px-5 py-3">
                <span className="text-white font-bold text-lg">350+</span>
                <span className="text-white/80 text-sm ml-1">Students Mentored</span>
              </div>
            </div>
          </div>
        </div>

        {/* Achievement Counters */}
        <div className={`grid grid-cols-2 lg:grid-cols-4 gap-4 mt-16 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <CounterItem target={350} suffix="+" label="Students Mentored" icon={Users} />
          <CounterItem target={4} suffix="+" label="Years Teaching" icon={BookOpen} />
          <CounterItem target={98} suffix="%" label="Academic Excellence" icon={Award} />
          <CounterItem target={100} suffix="%" label="Commitment Score" icon={Star} />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 animate-bounce">
        <ChevronDown className="w-6 h-6" />
      </div>

      {/* Wave divider */}
      <div className="wave-divider">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="fill-slate-50 dark:fill-gray-950">
          <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" />
        </svg>
      </div>
    </section>
  );
}
