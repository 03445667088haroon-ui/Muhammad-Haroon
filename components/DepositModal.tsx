
import React, { useState, useEffect } from 'react';
import { PAKISTAN_BANKS, CRYPTO_ASSETS } from '../constants';

interface DepositModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (amount: number, source: string, type: string) => void;
}

type DepositType = 'Bank' | 'Crypto' | 'Card';

export const DepositModal: React.FC<DepositModalProps> = ({ isOpen, onClose, onConfirm }) => {
  const [step, setStep] = useState(1);
  const [depositType, setDepositType] = useState<DepositType>('Bank');
  const [selectedSource, setSelectedSource] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [holderName, setHolderName] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [amount, setAmount] = useState('');
  const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvv: '' });
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (depositType === 'Bank' && accountNumber.length >= 8 && selectedSource) {
      setIsVerifying(true);
      const timer = setTimeout(() => {
        setHolderName("Alexander Rivera (Verified)");
        setIsVerifying(false);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      setHolderName('');
    }
  }, [accountNumber, selectedSource, depositType]);

  if (!isOpen) return null;

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleSubmit = () => {
    setIsProcessing(true);
    setTimeout(() => {
      onConfirm(parseFloat(amount), selectedSource || depositType, depositType);
      setIsProcessing(false);
      setStep(1);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="p-6 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
          <h3 className="font-bold text-slate-900">Add Funds</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">✕</button>
        </div>

        <div className="p-8">
          {step === 1 && (
            <div className="space-y-6">
              <p className="text-sm text-slate-500 font-medium text-center">Select deposit method</p>
              <div className="grid grid-cols-1 gap-3">
                {[
                  { id: 'Bank' as DepositType, label: 'Pakistan Bank', icon: '🇵🇰' },
                  { id: 'Crypto' as DepositType, label: 'Crypto Wallet', icon: '₿' },
                  { id: 'Card' as DepositType, label: 'Visa / Mastercard', icon: '💳' },
                ].map((m) => (
                  <button 
                    key={m.id}
                    onClick={() => setDepositType(m.id)}
                    className={`p-4 rounded-2xl border-2 transition-all flex items-center space-x-4 ${depositType === m.id ? 'border-blue-600 bg-blue-50/50 text-blue-600' : 'border-slate-100 text-slate-600'}`}
                  >
                    <span className="text-2xl">{m.icon}</span>
                    <span className="font-bold text-sm uppercase tracking-wider">{m.label}</span>
                  </button>
                ))}
              </div>
              <button onClick={handleNext} className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-lg">
                Continue
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              {depositType === 'Bank' && (
                <div className="space-y-4">
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Select Source Bank</label>
                    <select 
                      value={selectedSource}
                      onChange={(e) => setSelectedSource(e.target.value)}
                      className="w-full bg-slate-50 border-none rounded-xl p-4 text-sm font-medium focus:ring-2 focus:ring-blue-600 mt-1"
                    >
                      <option value="">Choose Bank</option>
                      {PAKISTAN_BANKS.map(b => <option key={b.id} value={b.name}>{b.name}</option>)}
                    </select>
                  </div>
                  <div className="relative">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Account Number</label>
                    <input 
                      type="text" 
                      value={accountNumber}
                      placeholder="Enter account number"
                      onChange={(e) => setAccountNumber(e.target.value)}
                      className="w-full bg-slate-50 border-none rounded-xl p-4 text-sm font-medium focus:ring-2 focus:ring-blue-600 mt-1"
                    />
                    {isVerifying && (
                      <div className="absolute right-4 top-10">
                        <div className="w-4 h-4 border-2 border-blue-600/20 border-t-blue-600 rounded-full animate-spin"></div>
                      </div>
                    )}
                  </div>
                  {holderName && (
                    <div className="p-3 bg-blue-50 rounded-xl border border-blue-100 animate-in slide-in-from-top-1 duration-300">
                      <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Linked Account</p>
                      <p className="text-sm font-bold text-blue-900">{holderName}</p>
                    </div>
                  )}
                </div>
              )}

              {depositType === 'Crypto' && (
                <div className="space-y-4">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Select Asset</label>
                  <select 
                    value={selectedSource}
                    onChange={(e) => setSelectedSource(e.target.value)}
                    className="w-full bg-slate-50 border-none rounded-xl p-4 text-sm font-medium focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="">Choose Crypto</option>
                    {CRYPTO_ASSETS.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                  </select>
                  {selectedSource && (
                    <div className="p-3 bg-blue-50 rounded-xl border border-blue-100">
                      <p className="text-[10px] font-bold text-blue-400 uppercase mb-1">Deposit Address</p>
                      <p className="text-xs font-mono break-all text-blue-700">0x71C7656EC7ab88b098defB751B7401B5f6d8976F</p>
                    </div>
                  )}
                </div>
              )}

              {depositType === 'Card' && (
                <div className="space-y-4">
                  <input 
                    type="text" 
                    placeholder="Card Number"
                    className="w-full bg-slate-50 border-none rounded-xl p-4 text-sm font-medium focus:ring-2 focus:ring-blue-600"
                    onChange={(e) => setCardDetails({...cardDetails, number: e.target.value})}
                  />
                  <div className="flex space-x-3">
                    <input 
                      type="text" 
                      placeholder="MM/YY"
                      className="flex-1 bg-slate-50 border-none rounded-xl p-4 text-sm font-medium focus:ring-2 focus:ring-blue-600"
                      onChange={(e) => setCardDetails({...cardDetails, expiry: e.target.value})}
                    />
                    <input 
                      type="text" 
                      placeholder="CVV"
                      className="flex-1 bg-slate-50 border-none rounded-xl p-4 text-sm font-medium focus:ring-2 focus:ring-blue-600"
                      onChange={(e) => setCardDetails({...cardDetails, cvv: e.target.value})}
                    />
                  </div>
                </div>
              )}

              <div className="flex space-x-3">
                <button onClick={handleBack} className="flex-1 bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold">Back</button>
                <button 
                  disabled={!selectedSource && depositType !== 'Card'}
                  onClick={handleNext} 
                  className="flex-[2] bg-slate-900 text-white py-4 rounded-2xl font-bold disabled:opacity-30"
                >
                  Next
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="text-center">
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Deposit Amount (USD)</p>
                <div className="relative inline-block">
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 text-3xl font-bold text-slate-300">$</span>
                  <input 
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    autoFocus
                    className="bg-transparent border-none text-5xl font-black text-center focus:ring-0 w-48 pl-6"
                    placeholder="0.00"
                  />
                </div>
              </div>

              <div className="bg-slate-50 rounded-2xl p-4 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">Method</span>
                  <span className="font-bold text-slate-900">{depositType}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">Source</span>
                  <span className="font-bold text-slate-900">{selectedSource || 'External Card'}</span>
                </div>
                {holderName && (
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Owner</span>
                    <span className="font-bold text-emerald-600">Alexander R.</span>
                  </div>
                )}
              </div>

              <div className="flex space-x-3">
                <button onClick={handleBack} className="flex-1 bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold">Back</button>
                <button 
                  disabled={!amount || isProcessing}
                  onClick={handleSubmit} 
                  className="flex-[2] bg-emerald-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-emerald-100 flex items-center justify-center"
                >
                  {isProcessing ? (
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : 'Confirm Deposit'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
