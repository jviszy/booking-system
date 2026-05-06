import React, { useState } from 'react';
import { TIME_SLOTS } from '../data/services';
import { formatDate, getBookedSlots } from '../utils/helpers';

const TimeStep = ({ selectedTime, onSelect, selectedDate }) => {
  const [hoveredSlot, setHoveredSlot] = useState(null);
  const bookedSlots = getBookedSlots(selectedDate, TIME_SLOTS);

  return (
    <div className="animate-slide-up">
      <div className="text-center mb-10">
        <p className="text-[#d4a574] text-sm font-semibold tracking-[0.2em] uppercase mb-3">Timing</p>
        <h2 className="text-4xl md:text-5xl font-bold text-[#f5f5f5] mb-4 font-serif">Pick Your Time</h2>
        {selectedDate && (
          <p className="text-[#a0a0a0]">
            <i className="far fa-calendar mr-2 text-[#d4a574]"></i>
            {formatDate(selectedDate)}
          </p>
        )}
      </div>

      <div className="max-w-2xl mx-auto">
        <div className="card-luxury rounded-2xl p-6 md:p-8">
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {TIME_SLOTS.map((time) => {
              const isBooked = bookedSlots.includes(time);
              const isSelected = selectedTime === time;
              const isHovered = hoveredSlot === time && !isBooked;

              return (
                <button
                  key={time}
                  onClick={() => !isBooked && onSelect(time)}
                  onMouseEnter={() => setHoveredSlot(time)}
                  onMouseLeave={() => setHoveredSlot(null)}
                  disabled={isBooked}
                  className={`py-3 px-2 rounded-xl text-sm font-medium transition-all duration-300
                    ${isBooked 
                      ? 'slot-dark-disabled text-[#3d3d3d]' 
                      : 'slot-dark text-[#a0a0a0]'
                    }
                    ${isSelected ? 'slot-dark-selected shadow-[0_0_20px_rgba(212,165,116,0.3)]' : ''}
                    ${isHovered && !isSelected ? 'slot-dark-hover' : ''}
                  `}
                >
                  {time}
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center gap-6 mt-8 pt-6 border-t border-[#2d2d2d]">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded border border-[#3d3d3d] bg-[#1e1e1e]"></div>
              <span className="text-xs text-[#6b6b6b]">Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-[#c9956c]"></div>
              <span className="text-xs text-[#6b6b6b]">Selected</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-[#1a1a1a] border border-[#2d2d2d]"></div>
              <span className="text-xs text-[#6b6b6b]">Booked</span>
            </div>
          </div>
        </div>
      </div>

      {selectedTime && (
        <div className="text-center mt-8 animate-fade-in">
          <div className="inline-flex items-center gap-3 bg-[rgba(212,165,116,0.1)] border border-[rgba(212,165,116,0.2)] rounded-full px-6 py-3">
            <i className="far fa-clock text-[#d4a574]"></i>
            <span className="text-[#f5f5f5] font-semibold">{selectedTime}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default TimeStep;
