import { useEffect, useRef, useState } from 'react';
import { Users, BookOpen, Award, Heart } from 'lucide-react';

const stats = [
  {
    icon: Users,
    target: 350,
    suffix: '+',
    label: 'Students Mentored',
    desc: 'Across all age groups and grade levels',
    color: 'from-primary-600 to-primary-400',
    bgColor: 'bg-primary-50 dark:bg-primary-900/20',
    textColor: 'text-primary-700 dark:text-primary-400',
  },
  {
    icon: BookOpen,
    target: 4,
    suffix: '+',
    label: 'Years Teaching Experience',
    desc: 'Dedicated professional teaching journey',
    color: 'from-accent-600 to-accent-400',
    bgColor: 'bg-accent-50 dark:bg-accent-900/20',
    textColor: 'text-accent-700 dark:text-accent-400',
  },
  {
    icon: Award,
    target: 98,
    suffix: '%',
    label: 'Academic Excellence Score',
    desc: 'Consistent top performance throughout education',
    color: 'from-blue-600 to-blue-400',
    bgColor: 'bg-blue-50 dark:bg-blue-900/20',
    textColor: 'text-blue-700 dark:text-blue-400',
  },
  {
    icon: Heart,
    target: 100,
    suffix: '%',
    label: 'Commitment to Student Success',
    desc: 'Every student matters, every lesson counts',
    color: 'from-rose-500 to-pink-400',
    bgColor: 'bg-rose-50 dark:bg-rose-900/20',
    textColor: 'text-rose-700 dark:text-rose-400',
  },
];

function StatCard({ stat, delay }: { stat: typeof stats[0]; delay: number }) {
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
    const timer = setTimeout(() => {
      const duration = 2000;
      const steps = 60;
      const increment = stat.target / steps;
      let current = 0;
      const interval = setInterval(() => {
        current += increment;
        if (current >= stat.target) { setCount(stat.target); clearInterval(interval); }
        else setCount(Math.floor(current));
      }, duration / steps);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timer);
  }, [started, stat.target, delay]);

  return (
    <div
      ref={ref}
      className={`animate-on-scroll card p-8 text-center group border border-gray-100 dark:border-gray-700/50 overflow-hidden relative`}
    >
      {/* Background decoration */}
      <div className={`absolute top-0 right-0 w-24 h-24 rounded-full bg-gradient-to-br ${stat.color} opacity-5 blur-2xl group-hover:opacity-10 transition-opacity duration-500`} />

      <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center mx-auto mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
        <stat.icon className="w-10 h-10 text-white" />
      </div>

      <div className={`text-5xl font-bold font-display ${stat.textColor} mb-2 tabular-nums`}>
        {count}{stat.suffix}
      </div>

      <div className="font-semibold text-gray-900 dark:text-gray-100 text-lg mb-1.5">{stat.label}</div>
      <div className="text-sm text-gray-500 dark:text-gray-400">{stat.desc}</div>
    </div>
  );
}

export default function Achievements() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.animate-on-scroll').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="achievements" className="section-padding bg-slate-50 dark:bg-gray-950" ref={ref}>
      <div className="container-max">
        <div className="text-center mb-16 animate-on-scroll">
          <div className="inline-flex items-center gap-2 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
            Impact & Milestones
          </div>
          <h2 className="section-title">Achievements</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-600 to-accent-500 rounded-full mx-auto mb-4" />
          <p className="section-subtitle">
            Numbers that speak to the impact of dedicated, personalized education.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} delay={i * 200} />
          ))}
        </div>
      </div>
    </section>
  );
}
