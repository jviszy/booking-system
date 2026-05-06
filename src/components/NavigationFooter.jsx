import React from 'react';

const NavigationFooter = ({ currentStep, totalSteps, canProceed, onNext, onBack }) => {
  if (currentStep >= totalSteps - 1) return null;

  const isLastStep = currentStep === totalSteps - 2;

  return (
    <footer className="sticky bottom-0 z-40 glass-dark border-t border-[#2d2d2d]">
      <div className="max-w-4xl mx-auto p-4 flex gap-3">
        {currentStep > 0 && (
          <button
            onClick={onBack}
            className="px-6 py-3.5 rounded-xl border border-[#2d2d2d] text-[#a0a0a0] font-semibold hover:bg-[#2a2a2a] hover:text-[#f5f5f5] hover:border-[#3d3d3d] transition-all duration-300"
          >
            <i className="fas fa-arrow-left mr-2"></i> Back
          </button>
        )}
        <button
          onClick={onNext}
          disabled={!canProceed()}
          className={`flex-1 py-3.5 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all duration-300
            ${canProceed()
              ? 'btn-gold text-white hover:btn-gold-hover'
              : 'bg-[#1a1a1a] text-[#3d3d3d] border border-[#2d2d2d] cursor-not-allowed'
            }
          `}
        >
          {isLastStep ? (
            <>
              Review Booking <i className="fas fa-clipboard-check"></i>
            </>
          ) : (
            <>
              Continue <i className="fas fa-arrow-right"></i>
            </>
          )}
        </button>
      </div>
    </footer>
  );
};

export default NavigationFooter;
