interface FloatingWhatsAppProps {
  phone: string;
  companyName: string;
}

function formatWhatsAppNumber(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '');
  if (!digits) return '6282131615307';
  if (digits.startsWith('0')) {
    return `62${digits.slice(1)}`;
  }
  if (digits.startsWith('62')) {
    return digits;
  }
  return `62${digits}`;
}

export function FloatingWhatsApp({ phone, companyName }: FloatingWhatsAppProps) {
  const waNumber = formatWhatsAppNumber(phone);
  const defaultMessage = encodeURIComponent(
    `Halo ${companyName}, saya ingin berkonsultasi mengenai layanan transportasi dan pengiriman kargo proyek.`
  );
  const href = `https://wa.me/${waNumber}?text=${defaultMessage}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Hubungi ${companyName} via WhatsApp`}
      title={`Chat WhatsApp (${phone})`}
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 rounded-full"
    >
      <span className="hidden md:inline-block opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold shadow-lg pointer-events-none whitespace-nowrap">
        Chat WhatsApp
      </span>
      <span className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-lg shadow-emerald-950/25 flex items-center justify-center transition-transform duration-200 group-hover:scale-105 active:scale-95">
        {/* Official WhatsApp Logo SVG */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          className="w-8 h-8 fill-current"
          aria-hidden="true"
        >
          <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.352.615 4.648 1.781 6.672L2.56 29.333l6.827-1.792a13.28 13.28 0 0 0 6.617 1.792h.005c7.363 0 13.334-5.973 13.334-13.333 0-3.562-1.387-6.912-3.904-9.431a13.255 13.255 0 0 0-9.435-3.902Zm0 24.416h-.004a11.04 11.04 0 0 1-5.632-1.541l-.404-.24-4.051 1.063 1.081-3.949-.263-.419a11.01 11.01 0 0 1-1.693-5.893c0-6.112 4.972-11.084 11.088-11.084 2.961 0 5.744 1.155 7.837 3.249a11.013 11.013 0 0 1 3.247 7.835c0 6.113-4.973 11.085-11.086 11.085Zm6.08-8.301c-.333-.167-1.973-.973-2.279-1.085-.305-.111-.528-.167-.751.167-.223.333-.861 1.085-1.056 1.308-.195.223-.389.25-.723.083-.333-.167-1.408-.519-2.681-1.655-.991-.884-1.66-1.976-1.855-2.309-.195-.333-.021-.514.146-.68.15-.149.333-.389.5-.583.167-.195.223-.333.333-.556.111-.223.056-.417-.028-.583-.083-.167-.751-1.808-1.028-2.475-.271-.65-.546-.562-.751-.573-.195-.009-.417-.011-.639-.011s-.583.083-.889.417c-.305.333-1.167 1.141-1.167 2.781s1.195 3.225 1.361 3.448c.167.223 2.352 3.591 5.697 5.035.796.344 1.417.549 1.901.703.799.254 1.526.218 2.1.132.641-.096 1.973-.807 2.251-1.585.278-.779.278-1.447.195-1.585-.083-.139-.305-.223-.639-.389Z" />
        </svg>
      </span>
    </a>
  );
}
