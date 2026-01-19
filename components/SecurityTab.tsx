
import React, { useState } from 'react';
import { MOCK_SECURITY_LOGS } from '../constants';

export const SecurityTab: React.FC = () => {
  const [toggles, setToggles] = useState({
    twoFactor: true,
    biometrics: false,
    alertOnLogin: true,
    international: false
  });

  const handleToggle = (key: keyof typeof toggles) => {
    setToggles(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Settings */}
        <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
            <span className="mr-2">🛡️</span> Protection Settings
          </h3>
          <div className="space-y-6">
            {[
              { id: 'twoFactor', label: 'Two-Factor Authentication', desc: 'Secure your account with 2FA codes.' },
              { id: 'biometrics', label: 'FaceID / Biometric Login', desc: 'Faster access using system biometrics.' },
              { id: 'alertOnLogin', label: 'Real-time Login Alerts', desc: 'Get notified of every login attempt.' },
              { id: 'international', label: 'Lock International Usage', desc: 'Disable card use outside your home country.' },
            ].map((setting) => (
              <div key={setting.id} className="flex items-center justify-between">
                <div className="max-w-[70%]">
                  <p className="font-bold text-slate-800 text-sm">{setting.label}</p>
                  <p className="text-xs text-slate-500">{setting.desc}</p>
                </div>
                <button 
                  onClick={() => handleToggle(setting.id as any)}
                  className={`w-12 h-6 rounded-full transition-all relative ${toggles[setting.id as keyof typeof toggles] ? 'bg-emerald-500' : 'bg-slate-200'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${toggles[setting.id as keyof typeof toggles] ? 'left-7' : 'left-1'}`} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Device Status */}
        <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 2.18l7 3.12v4.7c0 4.41-2.99 8.52-7 9.58-4.01-1.06-7-5.17-7-9.58V6.3l7-3.12zM12 7c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
          </div>
          <h3 className="text-xl font-bold mb-6 flex items-center">
            <span className="mr-2">📱</span> Authorized Devices
          </h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-4 bg-white/5 p-4 rounded-2xl border border-white/10">
              <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center font-bold">IP</div>
              <div>
                <p className="font-bold text-sm">iPhone 15 Pro</p>
                <p className="text-[10px] text-slate-400">Current Device • Active Now</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 bg-white/5 p-4 rounded-2xl border border-white/10 opacity-60">
              <div className="w-10 h-10 bg-slate-700 rounded-xl flex items-center justify-center font-bold">MB</div>
              <div>
                <p className="font-bold text-sm">MacBook Pro 14"</p>
                <p className="text-[10px] text-slate-400">Authorized • 2 hours ago</p>
              </div>
            </div>
          </div>
          <button className="w-full mt-6 py-3 bg-white text-slate-900 rounded-xl text-sm font-bold hover:bg-slate-100 transition-all">
            Manage All Sessions
          </button>
        </div>
      </div>

      {/* Security Audit Log */}
      <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
        <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
          <span className="mr-2">📝</span> Security Audit Log
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] uppercase tracking-widest text-slate-400">
                <th className="pb-4 font-bold">Event</th>
                <th className="pb-4 font-bold">Device</th>
                <th className="pb-4 font-bold">Location</th>
                <th className="pb-4 font-bold">Time</th>
                <th className="pb-4 font-bold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {MOCK_SECURITY_LOGS.map((log) => (
                <tr key={log.id} className="text-sm">
                  <td className="py-4 font-bold text-slate-800">{log.event}</td>
                  <td className="py-4 text-slate-500">{log.device}</td>
                  <td className="py-4 text-slate-500">{log.location}</td>
                  <td className="py-4 text-slate-500">{log.timestamp}</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${log.status === 'Authorized' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
