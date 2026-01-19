
import React, { useState, useEffect } from 'react';
import { PAKISTAN_BANKS, PAKISTAN_WALLETS } from '../constants';
import { TransferEntity } from '../types';

interface TransferModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (amount: number, entity: string, type: string) => void;
}

export const TransferModal: React.FC<TransferModalProps> = ({ isOpen, onClose, onConfirm }) => {
  const [step, setStep] = useState(1);
  const [transferType, setTransferType] = useState<'Bank' | 'E-Wallet'>('Bank');
  const [selectedEntity, setSelectedEntity] = useState<string>('');
  const [accountNumber, setAccountNumber] = useState('');
  const [holderName, setHolderName] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [amount, setAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    // Reset verification when account number or entity changes
    setHolderName('');
    
    if (accountNumber.length >= 10 && selectedEntity) {
      setIsVerifying(true);
      const timer = setTimeout(() => {
        // Simulate a name lookup based on dummy logic
        const names = ["Muhammad Ahmed", "Sara Khan", "Zainab Bibi", "Abdul Rehman", "Fatima Ali"];
        const randomIndex = accountNumber.length % names.length;
        setHolderName(names[randomIndex]);
        setIsVerifying(false);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [accountNumber, selectedEntity]);

  if (!isOpen) return null;

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleSubmit = () => {
    setIsProcessing(true);
    setTimeout(() => {
      onConfirm(parseFloat(amount), selectedEntity, transferType);
      setIsProcessing(false);
      setStep(1);
      onClose();
    }, 2000);
  };

  const entities = transferType === 'Bank' ? PAKISTAN_BANKS : PAKISTAN_WALLETS;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden transition-all animate-in fade-in zoom-in duration-300">
        <div className="p-6 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
          <h3 className="font-bold text-slate-900">Transfer to Pakistan 🇵🇰</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">✕</button>
        </div>

        <div className="p-8">
          {step === 1 && (
            <div className="space-y-6">
              <p className="text-sm text-slate-500 font-medium text-center">Select transfer method</p>
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setTransferType('Bank')}
                  className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center space-y-2 ${transferType === 'Bank' ? 'border-blue-600 bg-blue-50/50 text-blue-600' : 'border-slate-100 text-slate-400'}`}
                >
                  <span className="text-2xl">🏦</span>
                  <span className="text-xs font-bold uppercase tracking-wider">Bank Transfer</span>
                </button>
                <button 
                  onClick={() => setTransferType('E-Wallet')}
                  className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center space-y-2 ${transferType === 'E-Wallet' ? 'border-blue-600 bg-blue-50/50 text-blue-600' : 'border-slate-100 text-slate-400'}`}
                >
                  <span className="text-2xl">📱</span>
                  <span className="text-xs font-bold uppercase tracking-wider">E-Wallet</span>
                </button>
              </div>
              <button onClick={handleNext} className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-lg">
                Continue
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Select {transferType}</label>
                <select 
                  value={selectedEntity}
                  onChange={(e) => setSelectedEntity(e.target.value)}
                  className="w-full bg-slate-50 border-none rounded-xl p-4 text-sm font-medium focus:ring-2 focus:ring-blue-600"
                >
                  <option value="">Choose {transferType === 'Bank' ? 'Bank' : 'Wallet'}</option>
                  {entities.map(e => <option key={e.id} value={e.name}>{e.name}</option>)}
                </select>
              </div>
              <div className="space-y-2 relative">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  {transferType === 'Bank' ? 'Account Number / IBAN' : 'Mobile Number'}
                </label>
                <div className="relative">
                  <input 
                    type="text"
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                    placeholder={transferType === 'Bank' ? 'PK00...' : '03xx-xxxxxxx'}
                    className="w-full bg-slate-50 border-none rounded-xl p-4 text-sm font-medium focus:ring-2 focus:ring-blue-600"
                  />
                  {isVerifying && (
                    <div className="absolute right-4 top-1/2 -translate-y-1/2">
                      <div className="w-4 h-4 border-2 border-blue-600/20 border-t-blue-600 rounded-full animate-spin"></div>
                    </div>
                  )}
                </div>
                
                {holderName && (
                  <div className="mt-2 p-3 bg-emerald-50 rounded-xl border border-emerald-100 flex items-center space-x-2 animate-in slide-in-from-top-1 duration-300">
                    <span className="text-emerald-500">✅</span>
                    <div>
                      <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Account Holder</p>
                      <p className="text-sm font-bold text-emerald-900">{holderName}</p>
                    </div>
                  </div>
                )}
              </div>
              <div className="flex space-x-3 pt-2">
                <button onClick={handleBack} className="flex-1 bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold">Back</button>
                <button 
                  disabled={!selectedEntity || !accountNumber || (!holderName && !isVerifying)}
                  onClick={handleNext} 
                  className="flex-[2] bg-slate-900 text-white py-4 rounded-2xl font-bold disabled:opacity-30"
                >
                  Confirm Recipient
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="text-center">
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Enter Amount (USD)</p>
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
                <p className="text-xs text-blue-600 mt-2 font-medium">Approx. PKR {(parseFloat(amount || '0') * 280.5).toLocaleString()}</p>
              </div>
              
              <div className="bg-slate-50 rounded-2xl p-4 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">Recipient Name</span>
                  <span className="font-bold text-slate-900">{holderName}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">Institution</span>
                  <span className="font-bold text-slate-900">{selectedEntity}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">Method</span>
                  <span className="font-bold text-slate-900">{transferType}</span>
                </div>
                <div className="flex justify-between text-xs border-t border-slate-100 pt-2 mt-2">
                  <span className="text-slate-400">Transfer Fee</span>
                  <span className="font-bold text-emerald-600">FREE</span>
                </div>
              </div>

              <div className="flex space-x-3">
                <button onClick={handleBack} className="flex-1 bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold">Back</button>
                <button 
                  disabled={!amount || isProcessing}
                  onClick={handleSubmit} 
                  className="flex-[2] bg-blue-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-blue-100 flex items-center justify-center"
                >
                  {isProcessing ? (
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : 'Send Money'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
