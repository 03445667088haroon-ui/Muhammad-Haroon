
import React, { useState } from 'react';

interface SecurityLockProps {
  onUnlock: () => void;
  onRegister: () => void;
}

export const SecurityLock: React.FC<SecurityLockProps> = ({ onUnlock, onRegister }) => {
  const [pin, setPin] = useState<string[]>([]);
  const targetPin = "1234";

  const handleKeypad = (val: string) => {
    if (pin.length < 4) {
      const newPin = [...pin, val];
      setPin(newPin);
      if (newPin.join('') === targetPin) {
        setTimeout(onUnlock, 300);
      } else if (newPin.length === 4) {
        setTimeout(() => setPin([]), 500); // Reset on wrong pin
      }
    }
  };

  return (
    <div className="fixed inset-0 z-[200] bg-slate-900 flex flex-col items-center justify-center p-8 text-white overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>
      <div className="absolute -top-24 -left-24 w-64 h-64 bg-emerald-500/5 rounded-full blur-[80px] pointer-events-none"></div>

      {/* Top Navigation for Sign Up */}
      <div className="absolute top-8 right-8 z-20">
        <button 
          onClick={onRegister}
          className="bg-white/5 hover:bg-white/10 border border-white/10 px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all backdrop-blur-md flex items-center space-x-2"
        >
          <span>✨</span>
          <span>Sign Up</span>
        </button>
      </div>

      <div className="mb-12 text-center animate-in fade-in slide-in-from-bottom-4 duration-700 relative z-10">
        <div className="w-20 h-20 bg-blue-600 rounded-3xl mx-auto flex items-center justify-center mb-6 shadow-2xl shadow-blue-500/30 ring-4 ring-blue-500/20">
          <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>
        <h2 className="text-3xl font-black tracking-tight mb-2">Nexus Vault</h2>
        <p className="text-slate-400 text-sm font-medium">Enter Secure PIN to access your assets</p>
      </div>

      <div className="flex space-x-4 mb-12 relative z-10">
        {[0, 1, 2, 3].map((i) => (
          <div 
            key={i} 
            className={`w-5 h-5 rounded-full border-2 border-blue-500/50 transition-all duration-300 ${pin.length > i ? 'bg-blue-500 border-blue-400 scale-125 shadow-lg shadow-blue-500/50' : 'bg-transparent'}`}
          />
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6 max-w-xs w-full relative z-10">
        {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"].map((val, i) => (
          val === "" ? <div key={i} /> : (
            <button
              key={i}
              onClick={() => val === "⌫" ? setPin(pin.slice(0, -1)) : handleKeypad(val)}
              className="w-18 h-18 rounded-full bg-slate-800/40 border border-white/5 hover:bg-slate-700/60 active:bg-blue-600 active:scale-95 transition-all flex items-center justify-center text-2xl font-bold backdrop-blur-sm"
            >
              {val}
            </button>
          )
        ))}
      </div>

      <div className="mt-12 flex flex-col items-center space-y-6 relative z-10">
        <div className="flex flex-col items-center space-y-3">
          <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em]">New to our platform?</p>
          <button 
            onClick={onRegister} 
            className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl text-sm font-black shadow-2xl shadow-blue-500/20 hover:scale-105 active:scale-95 transition-all"
          >
            <div className="absolute inset-0 bg-white/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <span className="relative flex items-center space-x-2">
              <span>Create Secure Account</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
            </span>
          </button>
        </div>
        
        <button className="text-slate-500 text-xs font-bold hover:text-slate-300 transition-colors tracking-wide uppercase">
          Forgot Security PIN?
        </button>
      </div>

      {/* Security Badge */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center space-x-2 text-[10px] text-slate-600 font-bold tracking-[0.3em] uppercase opacity-50">
        <span className="w-1 h-1 bg-slate-600 rounded-full"></span>
        <span>End-to-End Encrypted</span>
        <span className="w-1 h-1 bg-slate-600 rounded-full"></span>
      </div>
    </div>
  );
};
