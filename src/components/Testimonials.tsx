import { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Parent of Class 8 Student',
    role: 'Mathematics & Science',
    text: 'My son\'s grades improved dramatically within just three months. Vaishnavi Ma\'am\'s concept-based teaching made him understand subjects rather than just memorize. His confidence has grown immensely.',
    rating: 5,
    highlight: 'Improved Academic Performance',
  },
  {
    name: 'Parent of Class 5 Student',
    role: 'All Subjects',
    text: 'The personalized attention my daughter receives is remarkable. Vaishnavi Ma\'am identifies weak areas quickly and works on them systematically. Regular parent feedback sessions keep us well informed.',
    rating: 5,
    highlight: 'Better Confidence',
  },
  {
    name: 'Spoken English Student',
    role: 'English Communication',
    text: 'I was hesitant to speak English before joining Vaishnavi Ma\'am\'s classes. Her patient approach and practical exercises helped me gain fluency and confidence. Now I communicate without hesitation.',
    rating: 5,
    highlight: 'Enhanced Communication Skills',
  },
  {
    name: 'Parent of Class 10 Student',
    role: 'Board Exam Preparation',
    text: 'Vaishnavi Ma\'am\'s exam-oriented preparation strategy was exactly what my child needed. Her knowledge of competitive exams adds extra depth to her teaching. Outstanding results in board exams.',
    rating: 5,
    highlight: 'Strong Subject Understanding',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = useCallback(() => {
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
  }, []);

  const stopTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);

  useEffect(() => {
    startTimer();
    return stopTimer;
  }, [startTimer, stopTimer]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.animate-on-scroll').forEach((el) => {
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

  const goTo = (index: number) => {
    stopTimer();
    setCurrent(index);
    startTimer();
  };

  const prev = () => { goTo((current - 1 + testimonials.length) % testimonials.length); };
  const next = () => { goTo((current + 1) % testimonials.length); };

  return (
    <section className="section-padding bg-slate-50 dark:bg-gray-950" ref={ref}>
      <div className="container-max">
        <div className="text-center mb-16 animate-on-scroll">
          <div className="inline-flex items-center gap-2 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
            Student Success Stories
          </div>
          <h2 className="section-title">What Parents & Students Say</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-600 to-accent-500 rounded-full mx-auto mb-4" />
          <p className="section-subtitle">
            Real feedback from families who have experienced the difference personalized tutoring makes.
          </p>
        </div>

        <div className="max-w-4xl mx-auto animate-on-scroll">
          <div className="relative overflow-hidden rounded-3xl bg-white dark:bg-gray-800 shadow-card-hover border border-gray-100 dark:border-gray-700/50">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {testimonials.map((t) => (
                <div key={t.name} className="w-full flex-shrink-0 p-8 sm:p-12">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-600 to-primary-400 flex items-center justify-center mb-6 shadow-lg">
                      <Quote className="w-8 h-8 text-white" />
                    </div>

                    <div className="inline-flex items-center gap-1 bg-accent-50 dark:bg-accent-900/20 text-accent-700 dark:text-accent-400 rounded-full px-4 py-1.5 text-sm font-semibold mb-5">
                      {t.highlight}
                    </div>

                    <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-8 max-w-2xl italic">
                      "{t.text}"
                    </p>

                    <div className="flex items-center gap-1 mb-4">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-accent-500 fill-accent-500" />
                      ))}
                    </div>

                    <div className="w-12 h-0.5 bg-gradient-to-r from-primary-500 to-accent-400 rounded-full mb-3" />

                    <div className="font-semibold text-gray-900 dark:text-white">{t.name}</div>
                    <div className="text-sm text-primary-600 dark:text-primary-400">{t.role}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation */}
            <div className="absolute top-1/2 -translate-y-1/2 left-4 right-4 flex justify-between pointer-events-none">
              <button
                onClick={prev}
                className="pointer-events-auto w-10 h-10 rounded-full bg-white/90 dark:bg-gray-700/90 shadow-lg flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-primary-900/30 hover:text-primary-700 dark:hover:text-primary-400 transition-all duration-200"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={next}
                className="pointer-events-auto w-10 h-10 rounded-full bg-white/90 dark:bg-gray-700/90 shadow-lg flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-primary-900/30 hover:text-primary-700 dark:hover:text-primary-400 transition-all duration-200"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Dots */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`transition-all duration-300 rounded-full ${
                  i === current
                    ? 'w-8 h-3 bg-primary-600 dark:bg-primary-400'
                    : 'w-3 h-3 bg-gray-300 dark:bg-gray-600 hover:bg-primary-300 dark:hover:bg-primary-700'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
