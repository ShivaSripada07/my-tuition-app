import { useEffect, useRef } from 'react';
import { Mic, BookOpen, CheckCircle2, Clock } from 'lucide-react';

const subjects = [
  'Mathematics', 'Science', 'Physics', 'Chemistry',
  'English', 'Social Studies', 'General Knowledge', 'Reasoning Skills',
];

const approaches = [
  'Concept-Based Learning', 'Personalized Attention',
  'Student-Oriented Methods', 'Progress Tracking',
  'Regular Assessments', 'Parent Feedback Sessions',
];

const englishSkills = [
  'Spoken English Development', 'Grammar Improvement',
  'Communication Skills', 'Confidence Building', 'Vocabulary Enhancement',
];

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.animate-on-scroll, .animate-on-scroll-left, .animate-on-scroll-right').forEach((el, i) => {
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
    <section id="experience" className="section-padding bg-white dark:bg-gray-900" ref={ref}>
      <div className="container-max">
        {/* Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <div className="inline-flex items-center gap-2 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
            Professional Experience
          </div>
          <h2 className="section-title">Teaching Experience</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-600 to-accent-500 rounded-full mx-auto mb-4" />
          <p className="section-subtitle">
            Years of dedicated teaching experience delivering results through personalized education.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* English Trainer Card */}
          <div className="animate-on-scroll-left card p-8 border border-gray-100 dark:border-gray-700/50">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-600 to-primary-400 flex items-center justify-center shadow-lg flex-shrink-0">
                <Mic className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white">
                  English & Spoken English Trainer
                </h3>
                <div className="flex items-center gap-2 mt-1.5">
                  <div className="flex items-center gap-1.5 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 rounded-full px-3 py-1 text-sm font-semibold">
                    <Clock className="w-3.5 h-3.5" />
                    3 Years Experience
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              {englishSkills.map((skill) => (
                <div key={skill} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary-600 dark:text-primary-400" />
                  </div>
                  <span className="text-gray-700 dark:text-gray-300 text-sm">{skill}</span>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-primary-600 to-primary-500 rounded-xl p-4 text-white">
              <div className="text-sm opacity-80 mb-1">Focus Area</div>
              <div className="font-semibold">Building fluency, confidence, and professional communication skills through structured spoken English training.</div>
            </div>
          </div>

          {/* Home Tutor Card */}
          <div className="animate-on-scroll-right card p-8 border border-gray-100 dark:border-gray-700/50">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-600 to-accent-400 flex items-center justify-center shadow-lg flex-shrink-0">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white">
                  Home Tuition Mentor
                </h3>
                <div className="flex items-center gap-2 mt-1.5">
                  <div className="flex items-center gap-1.5 bg-accent-50 dark:bg-accent-900/30 text-accent-700 dark:text-accent-400 rounded-full px-3 py-1 text-sm font-semibold">
                    <Clock className="w-3.5 h-3.5" />
                    4 Years Experience
                  </div>
                </div>
              </div>
            </div>

            {/* Classes */}
            <div className="mb-5">
              <div className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wide mb-2">Teaching Classes</div>
              <div className="bg-accent-50 dark:bg-accent-900/20 border border-accent-100 dark:border-accent-800/30 rounded-xl px-4 py-2.5 text-accent-800 dark:text-accent-300 font-bold text-lg">
                1st Standard to 10th Standard
              </div>
            </div>

            {/* Subjects */}
            <div className="mb-5">
              <div className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wide mb-2">Subjects Covered</div>
              <div className="flex flex-wrap gap-2">
                {subjects.map((subject) => (
                  <span
                    key={subject}
                    className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </div>

            {/* Approaches */}
            <div>
              <div className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wide mb-2">Teaching Approach</div>
              <div className="grid grid-cols-2 gap-2">
                {approaches.map((a) => (
                  <div key={a} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent-500 flex-shrink-0" />
                    <span className="text-xs text-gray-600 dark:text-gray-400">{a}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Competitive Exams Section */}
        <div className="mt-12 animate-on-scroll">
          <div className="bg-gradient-to-br from-gray-900 to-primary-900 dark:from-gray-800 dark:to-primary-900 rounded-3xl p-8 sm:p-10 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent-500/10 rounded-full blur-3xl" />

            <div className="relative">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-sm font-semibold mb-6">
                Competitive Examination Expertise
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-display font-bold text-2xl mb-3">Since 2022 — Active Competitive Exam Preparation</h3>
                  <p className="text-white/70 text-sm leading-relaxed mb-5">
                    Actively preparing for various prestigious competitive examinations, building extensive knowledge across multiple domains.
                  </p>

                  <div className="space-y-2">
                    {['UPSC Civil Services (CSE)', 'NDA', 'SSC CGL', 'TGPSC Group Examinations', 'Banking Examinations'].map((exam) => (
                      <div key={exam} className="flex items-center gap-3 bg-white/10 rounded-xl px-4 py-2.5">
                        <div className="w-2 h-2 rounded-full bg-accent-400 flex-shrink-0" />
                        <span className="text-sm font-medium">{exam}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-white/90 mb-4">Knowledge Areas Enhanced</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      'Current Affairs', 'Quantitative Aptitude', 'Logical Reasoning',
                      'Arithmetic Reasoning', 'General Science', 'English Language',
                      'Social Sciences', 'Analytical Thinking',
                    ].map((area) => (
                      <div key={area} className="flex items-center gap-2 bg-white/5 rounded-lg px-3 py-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-accent-400 flex-shrink-0" />
                        <span className="text-xs text-white/80">{area}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 bg-accent-500/20 border border-accent-500/30 rounded-xl p-4">
                    <div className="text-accent-300 text-sm font-semibold mb-1">Key Benefit</div>
                    <div className="text-white/80 text-sm leading-relaxed">
                      This ongoing learning journey strengthens the ability to guide students effectively across all subjects with up-to-date knowledge.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
