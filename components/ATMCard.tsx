
import React, { useState } from 'react';
import { CardDetails } from '../types';

interface ATMCardProps {
  card: CardDetails;
}

export const ATMCard: React.FC<ATMCardProps> = ({ card }) => {
  const [showFullNumber, setShowFullNumber] = useState(false);

  const maskNumber = (num: string) => {
    if (showFullNumber) return num;
    return num.replace(/\d{4} \d{4} \d{4}/, "**** **** ****");
  };

  return (
    <div 
      className="relative w-full h-56 rounded-2xl p-8 text-white shadow-2xl overflow-hidden card-gradient transition-transform hover:scale-[1.02] cursor-pointer"
      onClick={() => setShowFullNumber(!showFullNumber)}
    >
      {/* Glossy Overlay */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
      
      {/* Card Header */}
      <div className="flex justify-between items-start mb-10">
        <div>
          <p className="text-xs font-light tracking-widest text-slate-300 uppercase">Nexus Platinum</p>
          <div className="w-12 h-8 bg-amber-200/80 rounded mt-2 opacity-80"></div>
        </div>
        <div className="text-2xl font-bold italic tracking-tighter">
          {card.type}
        </div>
      </div>

      {/* Card Number */}
      <div className="mb-8">
        <p className="text-2xl font-mono tracking-[0.2em] drop-shadow-md">
          {maskNumber(card.cardNumber)}
        </p>
      </div>

      {/* Card Footer */}
      <div className="flex justify-between items-end">
        <div>
          <p className="text-[10px] uppercase text-slate-400 tracking-wider mb-1">Card Holder</p>
          <p className="font-medium tracking-wide">{card.cardHolder}</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] uppercase text-slate-400 tracking-wider mb-1">Expires</p>
          <p className="font-medium">{card.expiryDate}</p>
        </div>
      </div>
    </div>
  );
};
