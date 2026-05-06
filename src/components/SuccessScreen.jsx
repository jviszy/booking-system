import React, { useEffect } from 'react';
import { BARBER_INFO } from '../data/services';
import { formatDate, createConfetti } from '../utils/helpers';

const SuccessScreen = ({ booking, onNewBooking }) => {
  useEffect(() => {
    createConfetti(60);
  }, []);

  return (
    <div className="animate-scale-in max-w-lg mx-auto text-center py-12">
      <div className="w-24 h-24 bg-[rgba(212,165,116,0.15)] rounded-full flex items-center justify-center mx-auto mb-6 animate-float">
        <i className="fas fa-check text-4xl text-[#d4a574]"></i>
      </div>

      <h2 className="text-4xl font-bold text-[#f5f5f5] mb-3 font-serif">Booking Confirmed</h2>
      <p className="text-[#a0a0a0] mb-10">Your appointment has been reserved. We look forward to serving you.</p>

      <div className="card-luxury rounded-2xl p-8 mb-10 text-left">
        <div className="text-center mb-6 pb-6 border-b border-[#2d2d2d]">
          <p className="text-xs text-[#6b6b6b] uppercase tracking-[0.2em] font-semibold mb-2">Booking Reference</p>
          <p className="text-3xl font-mono font-bold text-gradient-gold tracking-wider">{booking.id}</p>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-[#6b6b6b] text-sm">Service</span>
            <span className="font-semibold text-[#f5f5f5]">{booking.service.name}</span>
          </div>
          {booking.barber && (
            <div className="flex justify-between items-center">
              <span className="text-[#6b6b6b] text-sm">Barber</span>
              <span className="font-semibold text-[#f5f5f5]">{booking.barber.name}</span>
            </div>
          )}
          <div className="flex justify-between items-center">
            <span className="text-[#6b6b6b] text-sm">Date</span>
            <span className="font-semibold text-[#f5f5f5]">{formatDate(booking.date)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[#6b6b6b] text-sm">Time</span>
            <span className="font-semibold text-[#f5f5f5]">{booking.time}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[#6b6b6b] text-sm">Price</span>
            <span className="font-semibold text-gradient-gold text-lg">{booking.service.price}</span>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-[#2d2d2d]">
          <div className="flex items-center gap-3 text-sm text-[#a0a0a0]">
            <i className="fas fa-map-marker-alt text-[#d4a574]"></i>
            <span>{BARBER_INFO.address}</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-[#a0a0a0] mt-2">
            <i className="fas fa-phone text-[#d4a574]"></i>
            <span>{BARBER_INFO.phone}</span>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <button
          onClick={onNewBooking}
          className="btn-gold w-full py-4 rounded-xl text-white font-bold text-lg hover:btn-gold-hover"
        >
          <i className="fas fa-plus mr-2"></i> Book Another
        </button>
        <button
          onClick={() => window.print()}
          className="w-full py-3 rounded-xl border border-[#2d2d2d] text-[#a0a0a0] font-semibold hover:bg-[#2a2a2a] hover:text-[#f5f5f5] transition-all duration-300"
        >
          <i className="fas fa-print mr-2"></i> Print Confirmation
        </button>
      </div>

      <p className="text-xs text-[#6b6b6b] mt-8 leading-relaxed">
        A confirmation has been saved to your browser.<br/>
        Please arrive 10 minutes early. Cancellation must be made 24 hours prior.
      </p>
    </div>
  );
};

export default SuccessScreen;
