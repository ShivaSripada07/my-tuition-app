import { useEffect, useRef } from 'react';
import { Phone, MapPin, Navigation, Send, Mail } from 'lucide-react';

const MAPS_LINK = 'https://maps.app.goo.gl/9jsdKKfLdwQ5zYPd8';

export default function Contact() {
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
    <section id="contact" className="section-padding bg-slate-50 dark:bg-gray-950" ref={ref}>
      <div className="container-max">
        <div className="text-center mb-16 animate-on-scroll">
          <div className="inline-flex items-center gap-2 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
            Get In Touch
          </div>
          <h2 className="section-title">Contact Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-600 to-accent-500 rounded-full mx-auto mb-4" />
          <p className="section-subtitle">
            Ready to start your learning journey? Reach out and let's discuss how I can help.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left - Contact Info + CTA */}
          <div className="space-y-5">
            {/* Phone Card */}
            <a
              href="tel:+919347552403"
              className="animate-on-scroll card p-6 flex items-center gap-4 group border border-gray-100 dark:border-gray-700/50 block"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-600 to-primary-400 flex items-center justify-center shadow-lg flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                <Phone className="w-7 h-7 text-white" />
              </div>
              <div>
                <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">Phone</div>
                <div className="font-semibold text-gray-900 dark:text-white text-lg">+91 9347552403</div>
              </div>
            </a>

            {/* Email Card */}
            <a
              href="mailto:vaishnavisripada4901@gmail.com"
              className="animate-on-scroll card p-6 flex items-center gap-4 group border border-gray-100 dark:border-gray-700/50 block"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent-600 to-accent-400 flex items-center justify-center shadow-lg flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                <Mail className="w-7 h-7 text-white" />
              </div>
              <div>
                <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">Email</div>
                <div className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base break-all">vaishnavisripada4901@gmail.com</div>
              </div>
            </a>

            {/* Location Card */}
            <a
              href={MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="animate-on-scroll card p-6 flex items-start gap-4 group border border-gray-100 dark:border-gray-700/50 block"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center shadow-lg flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                <MapPin className="w-7 h-7 text-white" />
              </div>
              <div>
                <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">Location</div>
                <div className="font-semibold text-gray-900 dark:text-white">Near Boys BC Hostel, NG College Backside</div>
                <div className="text-gray-600 dark:text-gray-400 text-sm mt-0.5">HYD Road, Nalgonda, Telangana, India</div>
              </div>
            </a>

            {/* Quick CTA */}
            <div className="animate-on-scroll bg-gradient-to-br from-primary-700 to-primary-500 rounded-2xl p-6 text-white">
              <h4 className="font-display font-bold text-lg mb-2">Get Started Today</h4>
              <p className="text-white/80 text-sm mb-5 leading-relaxed">
                Experience personalized teaching firsthand. Contact me today to discuss your child's learning needs and schedule.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="tel:+919347552403"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-primary-700 font-semibold rounded-xl hover:bg-accent-50 transition-all duration-200 text-sm"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </a>
                <a
                  href={`https://wa.me/919347552403?text=${encodeURIComponent("Hello Vaishnavi Ma'am, I am interested in enrolling for tuition classes. Could you please provide more details regarding the classes, timings, and admission process?")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-green-500 hover:bg-green-400 text-white font-semibold rounded-xl transition-all duration-200 text-sm"
                >
                  <Send className="w-4 h-4" />
                  WhatsApp
                </a>
                <a
                  href={MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/15 border border-white/30 text-white font-semibold rounded-xl hover:bg-white/25 transition-all duration-200 text-sm"
                >
                  <Navigation className="w-4 h-4" />
                  Get Directions
                </a>
              </div>
            </div>
          </div>

          {/* Right - Google Maps */}
          <div className="animate-on-scroll-right">
            <div className="card overflow-hidden border border-gray-100 dark:border-gray-700/50 h-full min-h-[500px] relative">
              <iframe
                src="https://maps.google.com/maps?q=Nalgonda+Telangana+India&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '500px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Vaishnavi Sripada - Tuition Location, Nalgonda"
                className="rounded-2xl"
              />
              {/* Overlay with directions link */}
              <div className="absolute bottom-4 left-4 right-4">
                <a
                  href={MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-white dark:bg-gray-800 text-primary-700 dark:text-primary-400 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5"
                >
                  <Navigation className="w-5 h-5" />
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
