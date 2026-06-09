import { useEffect, useRef } from 'react';
import { GraduationCap, BookOpen, Building2, School } from 'lucide-react';

const qualifications = [
  {
    icon: GraduationCap,
    degree: 'Bachelor of Education (B.Ed.)',
    subject: 'Social Studies & English Methodology',
    score: '98%',
    color: 'from-primary-600 to-primary-400',
    bgColor: 'bg-primary-50 dark:bg-primary-900/20',
    borderColor: 'border-primary-200 dark:border-primary-800/50',
    year: '2022–2024',
  },
  {
    icon: BookOpen,
    degree: 'Bachelor of Arts (B.A.)',
    subject: 'Public Administration',
    score: '96%',
    color: 'from-accent-600 to-accent-400',
    bgColor: 'bg-accent-50 dark:bg-accent-900/20',
    borderColor: 'border-accent-200 dark:border-accent-800/50',
    year: '2019–2022',
  },
  {
    icon: Building2,
    degree: 'Intermediate (+2)',
    subject: 'PM Shri Kendriya Vidyalaya',
    score: '98%',
    color: 'from-blue-600 to-blue-400',
    bgColor: 'bg-blue-50 dark:bg-blue-900/20',
    borderColor: 'border-blue-200 dark:border-blue-800/50',
    year: '2017–2019',
  },
  {
    icon: School,
    degree: 'Secondary School (10th)',
    subject: 'The Nalgonda Public School',
    score: '98%',
    color: 'from-teal-600 to-teal-400',
    bgColor: 'bg-teal-50 dark:bg-teal-900/20',
    borderColor: 'border-teal-200 dark:border-teal-800/50',
    year: '2016–2017',
  },
];

export default function Qualifications() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.animate-on-scroll').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 150);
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
    <section id="qualifications" className="section-padding bg-slate-50 dark:bg-gray-950" ref={ref}>
      <div className="container-max">
        {/* Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <div className="inline-flex items-center gap-2 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
            Academic Excellence
          </div>
          <h2 className="section-title">Educational Qualifications</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-600 to-accent-500 rounded-full mx-auto mb-4" />
          <p className="section-subtitle">
            A strong academic foundation built through consistent excellence and dedication to learning.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-600 via-accent-500 to-teal-400 hidden md:block" />

          <div className="space-y-8">
            {qualifications.map((q) => (
              <div key={q.degree} className={`animate-on-scroll relative flex gap-6 md:gap-8`}>
                {/* Timeline dot */}
                <div className="hidden md:flex flex-col items-center">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${q.color} flex items-center justify-center shadow-lg flex-shrink-0 z-10`}>
                    <q.icon className="w-8 h-8 text-white" />
                  </div>
                </div>

                {/* Card */}
                <div className={`flex-1 ${q.bgColor} border ${q.borderColor} rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 group`}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3 md:hidden mb-3">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${q.color} flex items-center justify-center shadow-md`}>
                        <q.icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="text-xs font-semibold text-gray-400 dark:text-gray-500 mb-1">{q.year}</div>
                      <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-1">
                        {q.degree}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">{q.subject}</p>
                    </div>
                    <div className="flex-shrink-0">
                      <div className={`inline-flex items-center px-4 py-2 rounded-xl bg-gradient-to-r ${q.color} text-white font-bold text-lg shadow-md`}>
                        {q.score}
                      </div>
                    </div>
                  </div>

                  {/* Score bar */}
                  <div className="mt-4">
                    <div className="flex justify-between text-xs text-gray-400 dark:text-gray-500 mb-1.5">
                      <span>Score</span>
                      <span>{q.score}</span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${q.color} transition-all duration-1000`}
                        style={{ width: `${parseInt(q.score)}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom highlight */}
        <div className="mt-14 animate-on-scroll">
          <div className="max-w-2xl mx-auto text-center glass-card p-8 rounded-3xl">
            <div className="text-5xl font-bold font-display gradient-text mb-2">98%</div>
            <div className="text-gray-500 dark:text-gray-400 font-medium">Average Academic Score Across All Qualifications</div>
            <div className="mt-3 text-sm text-gray-400 dark:text-gray-500">
              Consistent excellence demonstrating strong academic discipline and subject mastery
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
