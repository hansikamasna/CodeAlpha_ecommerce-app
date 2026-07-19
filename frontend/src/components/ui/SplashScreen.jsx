import { useEffect, useState } from 'react';

const SplashScreen = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 2600);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 bg-white z-[9999] flex flex-col items-center justify-center"
      style={{ animation: 'splashFade 0.6s ease-in-out 2s forwards' }}
    >
      {/* Logo SVG — inline recreation of the RidRip wordmark style */}
      <div className="animate-fade-in">
        <img
          src="/ridrip-logo.png"
          alt="RidRip"
          className="w-64 md:w-80"
          onError={(e) => {
            // Fallback text logo if image not found
            e.target.style.display = 'none';
            e.target.nextSibling.style.display = 'block';
          }}
        />
        {/* Text fallback */}
        <div style={{ display: 'none' }} className="text-center">
          <h1 className="font-display text-6xl font-bold tracking-tighter text-black">RIDRIP</h1>
          <p className="text-xs tracking-widest text-gray-500 mt-2 font-light">est. thrift. repeat.</p>
        </div>
      </div>
      <p className="mt-6 text-xs tracking-[0.3em] uppercase text-gray-400 animate-fade-in font-light">
        est. thrift. repeat.
      </p>
    </div>
  );
};

export default SplashScreen;
