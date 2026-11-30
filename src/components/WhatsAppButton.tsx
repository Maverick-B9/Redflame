export default function WhatsAppButton() {
  const num = (import.meta.env.NEXT_PUBLIC_WHATSAPP_NUMBER as string | undefined) || '';
  const href = num
    ? `https://wa.me/${num.replace(/\D/g, '')}`
    : 'https://api.whatsapp.com/send/?phone=917353941416&text=Hi%20RedFlame';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="rf-whatsapp-btn"
      aria-label="Chat on WhatsApp"
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.7-5.4A8.4 8.4 0 1 1 21 11.5z"
          stroke="#ffffff"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9 9.5c.5 2 2.5 4 5 5l1.5-1.5-2-1-1 .8c-.8-.4-1.6-1.2-2-2l.8-1-1-2z"
          fill="#ffffff"
        />
      </svg>
    </a>
  );
}
