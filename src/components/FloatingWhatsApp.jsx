import { FaWhatsapp } from "react-icons/fa";

const FloatingWhatsApp = () => (
  <a
    href="https://wa.me/917204656119"
    target="_blank"
    rel="noreferrer"
    className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-2xl text-white shadow-2xl transition hover:scale-105"
    aria-label="Chat on WhatsApp"
  >
    <FaWhatsapp />
  </a>
);

export default FloatingWhatsApp;
