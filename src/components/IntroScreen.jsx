import { useEffect, useState } from "react";

const IntroScreen = () => {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const leaveTimer = window.setTimeout(() => setLeaving(true), 2200);
    const hideTimer = window.setTimeout(() => setVisible(false), 2800);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <div
      className={`fixed inset-0 z-[9999] grid place-items-center bg-[#9f7136] px-6 transition-opacity duration-700 ${
        leaving ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center text-center">
        <div className="relative grid h-44 w-44 place-items-center">
          <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 176 176" aria-hidden="true">
            <circle cx="88" cy="88" r="82" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="4" />
            <circle className="intro-progress-circle" cx="88" cy="88" r="82" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
          </svg>
          <div className="grid h-[150px] w-[150px] place-items-center rounded-full bg-[#9f7136] shadow-[0_24px_80px_rgba(54,34,14,0.18)]">
            <img src="/assets/logo.png" alt="Zentrax Construction" className="h-16 w-auto" />
          </div>
        </div>
        <h1 className="mt-16 font-display text-5xl font-semibold uppercase leading-[1.25] tracking-[0.28em] text-[#3a250f] sm:text-7xl">
          Zentrax
          <br />
          Construction
        </h1>
      </div>
    </div>
  );
};

export default IntroScreen;
