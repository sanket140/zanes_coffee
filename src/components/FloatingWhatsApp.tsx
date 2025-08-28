import { MessageCircle } from 'lucide-react';

export function FloatingWhatsApp() {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/919819820202', '_blank');
  };

  return (
    <button
      onClick={handleWhatsAppClick}
      className="floating-whatsapp bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors duration-300"
      data-testid="floating-whatsapp"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
    </button>
  );
}
