import { MessageCircle } from 'lucide-react';

const WHATSAPP_NUMBER = '919347552403';
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hello Vaishnavi Ma'am, I am interested in enrolling for tuition classes. Could you please provide more details regarding the classes, timings, and admission process?"
);

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-green-500 hover:bg-green-400 flex items-center justify-center shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 whatsapp-pulse"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-7 h-7 text-white fill-white" />
    </a>
  );
}
