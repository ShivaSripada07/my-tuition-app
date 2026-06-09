import { GraduationCap, MessageCircle, Mail, Heart, ArrowUp } from 'lucide-react';

const WHATSAPP_NUMBER = '919347552403';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Qualifications', href: '#qualifications' },
  { label: 'Experience', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 dark:bg-black text-white">
      <div className="container-max section-padding pb-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-600 to-primary-400 flex items-center justify-center shadow-lg">
                <GraduationCap className="w-7 h-7 text-white" />
              </div>
              <div>
                <div className="font-display font-bold text-lg">Vaishnavi Sripada</div>
                <div className="text-sm text-primary-400">Professional Home Tutor & Academic Mentor</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Empowering Students Through Knowledge, Confidence, and Consistent Excellence. Dedicated to personalized education that makes a real difference.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-5">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2">
              {quickLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                  className="text-gray-400 hover:text-primary-400 text-sm transition-colors duration-200 py-1"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Social & Contact */}
          <div>
            <h4 className="font-semibold text-white mb-5">Connect With Me</h4>
            <div className="flex gap-3 mb-6">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-xl bg-green-600 hover:bg-green-500 flex items-center justify-center transition-colors duration-200"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-6 h-6 text-white" />
              </a>
              <a
                href="mailto:vaishnavisripada4901@gmail.com"
                className="w-12 h-12 rounded-xl bg-primary-600 hover:bg-primary-500 flex items-center justify-center transition-colors duration-200"
                aria-label="Email"
              >
                <Mail className="w-6 h-6 text-white" />
              </a>
            </div>
            <div className="text-sm text-gray-400 space-y-1">
              <p>+91 9347552403</p>
              <p>vaishnavisripada4901@gmail.com</p>
              <p>Nalgonda, Telangana, India</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500 flex items-center gap-1">
            &copy; 2026 Vaishnavi Sripada. All Rights Reserved. Made with
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
          </p>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-xl bg-gray-800 hover:bg-primary-600 flex items-center justify-center transition-colors duration-200"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </footer>
  );
}
