import React from 'react';
import { formatDate } from '../utils/helpers';

const MyBookingsModal = ({ bookings, onClose, onCancel }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-[#1a1a1a] rounded-2xl shadow-2xl max-w-md w-full max-h-[80vh] overflow-hidden border border-[#2d2d2d] animate-scale-in">
        <div className="p-6 border-b border-[#2d2d2d] flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-[#f5f5f5] font-serif">My Bookings</h3>
            <p className="text-xs text-[#6b6b6b] mt-1">{bookings.length} appointment{bookings.length !== 1 ? 's' : ''} scheduled</p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-[#1e1e1e] border border-[#2d2d2d] flex items-center justify-center text-[#6b6b6b] hover:text-[#f5f5f5] hover:border-[#d4a574] transition-all duration-300"
            aria-label="Close"
          >
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className="overflow-y-auto max-h-[60vh] p-4 space-y-3">
          {bookings.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-[#1e1e1e] rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-calendar-times text-2xl text-[#3d3d3d]"></i>
              </div>
              <p className="text-[#6b6b6b] mb-2">No bookings yet</p>
              <p className="text-xs text-[#3d3d3d]">Your appointments will appear here</p>
            </div>
          ) : (
            bookings.map((booking) => (
              <div
                key={booking.id}
                className="border border-[#2d2d2d] rounded-xl p-5 hover:border-[#3d3d3d] transition-all duration-300 bg-[#1e1e1e]"
              >
                <div className="flex justify-between items-start mb-3">
                  <span className="text-xs font-mono text-[#d4a574] bg-[rgba(212,165,116,0.1)] px-2 py-1 rounded border border-[rgba(212,165,116,0.2)]">
                    {booking.id}
                  </span>
                  <button
                    onClick={() => onCancel(booking.id)}
                    className="text-[#6b6b6b] hover:text-red-400 text-xs font-medium transition-colors duration-300 flex items-center gap-1"
                  >
                    <i className="fas fa-times"></i> Cancel
                  </button>
                </div>
                <h4 className="font-bold text-[#f5f5f5] mb-1">{booking.service.name}</h4>
                <p className="text-sm text-[#a0a0a0] mb-2">
                  {formatDate(booking.date)} at {booking.time}
                </p>
                {booking.barber && (
                  <p className="text-xs text-[#6b6b6b] mb-2">
                    <i className="fas fa-user-tie mr-1 text-[#d4a574]"></i> {booking.barber.name}
                  </p>
                )}
                <div className="flex justify-between items-center pt-3 border-t border-[#2d2d2d]">
                  <span className="text-sm text-gradient-gold font-bold">{booking.service.price}</span>
                  <span className="text-xs text-[#6b6b6b] bg-[#1a1a1a] px-2 py-1 rounded">
                    {booking.service.duration}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default MyBookingsModal;
