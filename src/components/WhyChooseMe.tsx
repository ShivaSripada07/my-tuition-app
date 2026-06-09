import { useEffect, useRef } from 'react';
import {
  UserCheck, GraduationCap, RefreshCw, Lightbulb,
  Eye, BarChart3, Smile, Brain, MessageSquare, Target,
} from 'lucide-react';

const reasons = [
  { icon: UserCheck, title: 'Personalized Learning Plans', desc: 'Customized study plans tailored to each student\'s unique learning style and pace.' },
  { icon: GraduationCap, title: 'Strong Academic Background', desc: '98% scores across all qualifications — a track record of consistent academic excellence.' },
  { icon: RefreshCw, title: 'Updated Knowledge Through Competitive Exam Preparation', desc: 'Ongoing competitive exam prep ensures current, relevant, and comprehensive subject knowledge.' },
  { icon: Lightbulb, title: 'Concept-Based Teaching', desc: 'Focus on deep understanding over memorization, building a solid foundation for long-term success.' },
  { icon: Eye, title: 'Individual Attention', desc: 'Small batches and one-on-one sessions ensure no student is left behind.' },
  { icon: BarChart3, title: 'Regular Progress Monitoring', desc: 'Systematic tracking of academic progress with regular assessments and feedback.' },
  { icon: Smile, title: 'Friendly Learning Environment', desc: 'A comfortable, encouraging atmosphere where students feel safe to ask questions and learn.' },
  { icon: Brain, title: 'Focus on Long-Term Understanding', desc: 'Building knowledge that lasts — not just exam prep, but lifelong learning skills.' },
  { icon: MessageSquare, title: 'Communication With Parents', desc: 'Regular updates and parent-teacher discussions to ensure transparency and collaboration.' },
  { icon: Target, title: 'Exam-Oriented Preparation', desc: 'Strategic preparation methods aligned with exam patterns and scoring techniques.' },
];

export default function WhyChooseMe() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.animate-on-scroll').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 80);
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
    <section className="section-padding bg-white dark:bg-gray-900" ref={ref}>
      <div className="container-max">
        <div className="text-center mb-16 animate-on-scroll">
          <div className="inline-flex items-center gap-2 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
            What Sets Me Apart
          </div>
          <h2 className="section-title">Why Choose Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-600 to-accent-500 rounded-full mx-auto mb-4" />
          <p className="section-subtitle">
            Dedicated to providing an exceptional learning experience that goes beyond textbooks.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className={`animate-on-scroll card p-6 text-center group border border-gray-100 dark:border-gray-700/50 hover:border-primary-200 dark:hover:border-primary-700/50`}
            >
              <div className="w-14 h-14 rounded-2xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-100 dark:group-hover:bg-primary-800/40 group-hover:scale-110 transition-all duration-300">
                <reason.icon className="w-7 h-7 text-primary-600 dark:text-primary-400" />
              </div>
              <div className="w-10 h-1 bg-gradient-to-r from-primary-500 to-accent-400 rounded-full mx-auto mb-3 opacity-60 group-hover:opacity-100 transition-opacity duration-300" />
              <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-2 leading-tight">
                {reason.title}
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                {reason.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
