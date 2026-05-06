import React from 'react';
import { BARBER_INFO } from '../data/services';

const Header = ({ currentStep, totalSteps }) => {
  const progress = ((currentStep + 1) / totalSteps) * 100;
  const steps = ['Service', 'Date', 'Time', 'Details', 'Confirm'];

  return (
    <header className="sticky top-0 z-50 glass-dark">
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-gold flex items-center justify-center shadow-lg shadow-[rgba(212,165,116,0.3)]">
              <i className="fas fa-cut text-white text-lg"></i>
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#f5f5f5] tracking-tight font-serif">{BARBER_INFO.name}</h1>
              <p className="text-xs text-[#6b6b6b] font-medium">{BARBER_INFO.tagline}</p>
            </div>
          </div>
          <div className="hidden sm:block">
            <span className="text-xs font-semibold text-[#d4a574] bg-[rgba(212,165,116,0.1)] px-4 py-2 rounded-full border border-[rgba(212,165,116,0.2)]">
              Step {currentStep + 1} of {totalSteps}
            </span>
          </div>
        </div>

        <div className="w-full bg-[#2d2d2d] rounded-full h-1.5 overflow-hidden">
          <div className="h-full rounded-full bg-gradient-gold transition-all duration-700" style={{ width: `${progress}%` }}></div>
        </div>

        <div className="flex justify-between mt-4">
          {steps.map((label, idx) => (
            <div key={idx} className="flex flex-col items-center gap-2">
              <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-all duration-300
                ${idx < currentStep ? 'bg-[#a0704a] border-[#a0704a] text-white' : ''}
                ${idx === currentStep ? 'bg-[#c9956c] border-[#c9956c] text-white shadow-[0_0_15px_rgba(212,165,116,0.4)]' : ''}
                ${idx > currentStep ? 'border-[#3d3d3d] text-[#6b6b6b] bg-[#1e1e1e]' : ''}`}>
                {idx < currentStep ? <i className="fas fa-check text-xs"></i> : idx + 1}
              </div>
              <span className={`text-[10px] font-semibold uppercase tracking-wider ${idx === currentStep ? 'text-[#d4a574]' : 'text-[#6b6b6b]'}`}>
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
