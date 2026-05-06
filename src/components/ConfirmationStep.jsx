import React, { useState } from 'react';
import { BARBER_INFO } from '../data/services';
import { formatDate } from '../utils/helpers';

const ConfirmationStep = ({ booking, onConfirm, onBack }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleConfirm = async () => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    onConfirm();
  };

  return (
    <div className="animate-slide-up">
      <div className="text-center mb-10">
        <p className="text-[#d4a574] text-sm font-semibold tracking-[0.2em] uppercase mb-3">Review</p>
        <h2 className="text-4xl md:text-5xl font-bold text-[#f5f5f5] mb-4 font-serif">Confirm Your Booking</h2>
        <p className="text-[#a0a0a0]">Please verify all details before confirming</p>
      </div>

      <div className="max-w-md mx-auto">
        <div className="card-luxury rounded-2xl overflow-hidden animate-pulse-glow">
          {/* Header */}
          <div className="bg-gradient-gold p-6 text-white">
            <div className="flex items-center gap-3 mb-2">
              <i className="fas fa-cut text-2xl"></i>
              <h3 className="text-xl font-bold font-serif">{BARBER_INFO.name}</h3>
            </div>
            <p className="text-white/80 text-sm">{BARBER_INFO.address}</p>
          </div>

          {/* Details */}
          <div className="p-6 space-y-5">
            <div className="flex items-start gap-4 pb-5 border-b border-[#2d2d2d]">
              <div className="w-12 h-12 rounded-xl bg-[rgba(212,165,116,0.1)] flex items-center justify-center flex-shrink-0">
                <i className="fas fa-scissors text-[#d4a574]"></i>
              </div>
              <div>
                <p className="text-xs text-[#6b6b6b] uppercase tracking-wider font-semibold">Service</p>
                <p className="font-bold text-[#f5f5f5] text-lg">{booking.service.name}</p>
                <p className="text-sm text-[#a0a0a0]">{booking.service.duration} &bull; {booking.service.price}</p>
              </div>
            </div>

            {booking.barber && (
              <div className="flex items-start gap-4 pb-5 border-b border-[#2d2d2d]">
                <div className="w-12 h-12 rounded-xl bg-[rgba(212,165,116,0.1)] flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-user-tie text-[#d4a574]"></i>
                </div>
                <div>
                  <p className="text-xs text-[#6b6b6b] uppercase tracking-wider font-semibold">Barber</p>
                  <p className="font-bold text-[#f5f5f5]">{booking.barber.name}</p>
                  <p className="text-sm text-[#a0a0a0]">{booking.barber.role}</p>
                </div>
              </div>
            )}

            <div className="flex items-start gap-4 pb-5 border-b border-[#2d2d2d]">
              <div className="w-12 h-12 rounded-xl bg-[rgba(212,165,116,0.1)] flex items-center justify-center flex-shrink-0">
                <i className="far fa-calendar text-[#d4a574]"></i>
              </div>
              <div>
                <p className="text-xs text-[#6b6b6b] uppercase tracking-wider font-semibold">Date & Time</p>
                <p className="font-bold text-[#f5f5f5]">{formatDate(booking.date)}</p>
                <p className="text-sm text-[#a0a0a0]">{booking.time}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[rgba(212,165,116,0.1)] flex items-center justify-center flex-shrink-0">
                <i className="fas fa-user text-[#d4a574]"></i>
              </div>
              <div>
                <p className="text-xs text-[#6b6b6b] uppercase tracking-wider font-semibold">Customer</p>
                <p className="font-bold text-[#f5f5f5]">{booking.name}</p>
                <p className="text-sm text-[#a0a0a0]">{booking.phone}</p>
                {booking.email && <p className="text-sm text-[#a0a0a0]">{booking.email}</p>}
              </div>
            </div>

            {booking.notes && (
              <div className="mt-4 p-4 bg-[#1a1a1a] rounded-xl border border-[#2d2d2d]">
                <p className="text-xs text-[#6b6b6b] uppercase tracking-wider font-semibold mb-2">Special Requests</p>
                <p className="text-sm text-[#a0a0a0]">{booking.notes}</p>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="p-6 pt-0 space-y-3">
            <button
              onClick={handleConfirm}
              disabled={isSubmitting}
              className="btn-gold w-full py-4 rounded-xl text-white font-bold text-lg flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <div className="loader border-white border-t-transparent"></div>
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <i className="fas fa-check-circle"></i>
                  Confirm Booking
                </>
              )}
            </button>
            <button
              onClick={onBack}
              disabled={isSubmitting}
              className="w-full py-3 rounded-xl border border-[#2d2d2d] text-[#a0a0a0] font-semibold hover:bg-[#2a2a2a] hover:text-[#f5f5f5] transition-all duration-300"
            >
              Edit Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationStep;
