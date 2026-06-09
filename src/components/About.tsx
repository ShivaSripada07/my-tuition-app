import { useEffect, useRef } from 'react';
import { Heart, Target, Lightbulb, TrendingUp } from 'lucide-react';

const values = [
  { icon: Heart, title: 'Student-First Approach', desc: 'Every teaching decision centers around the student\'s unique needs and learning pace.' },
  { icon: Target, title: 'Goal-Oriented Learning', desc: 'Clear milestones and structured learning paths for measurable academic progress.' },
  { icon: Lightbulb, title: 'Concept Clarity', desc: 'Deep understanding over rote learning — building a strong academic foundation.' },
  { icon: TrendingUp, title: 'Continuous Growth', desc: 'Active competitive exam preparation keeps knowledge current and comprehensive.' },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.animate-on-scroll, .animate-on-scroll-left, .animate-on-scroll-right').forEach((el) => {
              el.classList.add('visible');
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
    <section id="about" className="section-padding bg-white dark:bg-gray-900" ref={ref}>
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image & decorative elements */}
          <div className="animate-on-scroll-left relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/4145153/pexels-photo-4145153.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Educator teaching students"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="glass-card p-4 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900/50 flex items-center justify-center">
                      <span className="text-2xl">🎓</span>
                    </div>
                    <div>
                      <div className="font-bold text-gray-900 dark:text-white">B.Ed. + B.A.</div>
                      <div className="text-sm text-primary-600 dark:text-primary-400">98% & 96% Score</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating card */}
            <div className="absolute -top-6 -right-6 bg-accent-500 rounded-2xl p-5 shadow-2xl text-white max-w-[180px]">
              <div className="text-3xl font-bold font-display">B.Ed.</div>
              <div className="text-sm opacity-90 mt-1">Social Studies &</div>
              <div className="text-sm opacity-90">English Methodology</div>
            </div>
          </div>

          {/* Right - Content */}
          <div>
            <div className="animate-on-scroll">
              <div className="inline-flex items-center gap-2 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
                About Me
              </div>
              <h2 className="section-title">About Vaishnavi</h2>
              <div className="w-16 h-1 bg-gradient-to-r from-primary-600 to-accent-500 rounded-full mb-6" />
            </div>

            <div className="animate-on-scroll animate-delay-200 space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
              <p>
                I am an enthusiastic educator committed to <strong className="text-gray-800 dark:text-gray-200">lifelong learning and academic excellence</strong>. My professional journey combines strong academic achievements, practical teaching experience, and continuous preparation for highly competitive examinations.
              </p>
              <p>
                My domains of study require me to stay updated with current affairs, evolving educational trends, logical reasoning techniques, and subject advancements on a daily basis. This continuous learning process allows me to remain <strong className="text-gray-800 dark:text-gray-200">adaptive, knowledgeable, and highly effective</strong> in teaching students from diverse academic backgrounds.
              </p>
              <p>
                I strongly believe that every student can excel when guided with <strong className="text-gray-800 dark:text-gray-200">patience, proper strategy, and personalized attention</strong>.
              </p>
            </div>

            {/* Value cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              {values.map((v, i) => (
                <div
                  key={v.title}
                  className={`animate-on-scroll animate-delay-${(i + 1) * 100 + 200} flex items-start gap-3 p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors duration-300 group`}
                >
                  <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center flex-shrink-0 group-hover:bg-primary-200 dark:group-hover:bg-primary-800/40 transition-colors duration-300">
                    <v.icon className="w-5 h-5 text-primary-700 dark:text-primary-400" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-gray-100 text-sm">{v.title}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 leading-relaxed">{v.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
