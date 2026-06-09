import { useEffect, useRef } from 'react';
import { MapPin, BookOpen, Users, Home, User, UserCircle } from 'lucide-react';

const modes = [
  { icon: Home, title: 'Home Tuition', desc: 'One-on-one personalized coaching at the student\'s residence' },
  { icon: User, title: 'Individual Tuition', desc: 'Focused single-student sessions at the tuition center' },
  { icon: UserCircle, title: 'Small Group Tuition', desc: 'Interactive small-batch learning with peer collaboration' },
];

export default function TuitionDetails() {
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
    <section className="section-padding bg-white dark:bg-gray-900" ref={ref}>
      <div className="container-max">
        <div className="text-center mb-16 animate-on-scroll">
          <div className="inline-flex items-center gap-2 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
            Class Information
          </div>
          <h2 className="section-title">Tuition Details</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-600 to-accent-500 rounded-full mx-auto mb-4" />
          <p className="section-subtitle">
            Flexible learning options designed to fit every student's needs and schedule.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Location Card */}
          <div className="animate-on-scroll card p-8 border border-gray-100 dark:border-gray-700/50 lg:row-span-2">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-600 to-primary-400 flex items-center justify-center shadow-lg mb-6">
              <MapPin className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-4">Location</h3>
            <div className="space-y-3 text-gray-600 dark:text-gray-400">
              <p>Near Boys BC Hostel,</p>
              <p>NG College Backside,</p>
              <p>HYD Road,</p>
              <p className="font-semibold text-gray-800 dark:text-gray-200 text-lg">Nalgonda</p>
            </div>

            <div className="mt-8 rounded-2xl overflow-hidden shadow-md border border-gray-100 dark:border-gray-700">
              <div className="bg-gradient-to-br from-primary-100 to-primary-50 dark:from-primary-900/30 dark:to-primary-800/20 p-8 text-center">
                <MapPin className="w-10 h-10 text-primary-600 dark:text-primary-400 mx-auto mb-3" />
                <div className="text-lg font-bold text-primary-800 dark:text-primary-300">Nalgonda, Telangana</div>
                <div className="text-sm text-primary-600 dark:text-primary-400 mt-1">India</div>
              </div>
            </div>
          </div>

          {/* Classes Card */}
          <div className="animate-on-scroll card p-8 border border-gray-100 dark:border-gray-700/50">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-600 to-accent-400 flex items-center justify-center shadow-lg mb-6">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-4">Classes Offered</h3>

            <div className="bg-gradient-to-r from-accent-50 to-accent-100/50 dark:from-accent-900/20 dark:to-accent-800/10 rounded-xl p-5 mb-6">
              <div className="text-sm text-accent-600 dark:text-accent-400 font-medium mb-1">Standards</div>
              <div className="text-2xl font-bold font-display text-accent-800 dark:text-accent-300">
                1st to 10th
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Subjects</div>
              <div className="flex flex-wrap gap-2">
                {['Mathematics', 'Science', 'Physics', 'Chemistry', 'English', 'Social Studies', 'GK', 'Reasoning'].map((s) => (
                  <span key={s} className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg text-xs font-medium">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-gray-100 dark:border-gray-700">
              <div className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">Special Training</div>
              <div className="inline-flex items-center gap-2 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 rounded-lg px-3 py-1.5 text-sm font-medium">
                <Users className="w-4 h-4" />
                Spoken English Classes
              </div>
            </div>
          </div>

          {/* Modes Card */}
          <div className="animate-on-scroll card p-8 border border-gray-100 dark:border-gray-700/50">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center shadow-lg mb-6">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-6">Learning Modes</h3>

            <div className="space-y-4">
              {modes.map((mode) => (
                <div
                  key={mode.title}
                  className="flex items-start gap-4 p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors duration-200 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center flex-shrink-0 group-hover:bg-primary-200 dark:group-hover:bg-primary-800/40 transition-colors">
                    <mode.icon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white text-sm">{mode.title}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{mode.desc}</div>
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
