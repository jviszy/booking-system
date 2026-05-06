import React, { useState } from 'react';
import { MONTH_NAMES, DAY_LABELS } from '../data/services';
import { generateCalendarDays, formatDate } from '../utils/helpers';

const DateStep = ({ selectedDate, onSelect }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [hoveredDay, setHoveredDay] = useState(null);
  const days = generateCalendarDays(currentYear, currentMonth);

  const prevMonth = () => {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(currentYear - 1); }
    else setCurrentMonth(currentMonth - 1);
  };
  const nextMonth = () => {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(currentYear + 1); }
    else setCurrentMonth(currentMonth + 1);
  };

  return (
    <div className="animate-slide-up">
      <div className="text-center mb-10">
        <p className="text-[#d4a574] text-sm font-semibold tracking-[0.2em] uppercase mb-3">Schedule</p>
        <h2 className="text-4xl md:text-5xl font-bold text-[#f5f5f5] mb-4 font-serif">Select Your Date</h2>
        <p className="text-[#a0a0a0] max-w-md mx-auto">Choose a day that works for your schedule</p>
      </div>

      <div className="max-w-lg mx-auto">
        <div className="card-luxury rounded-2xl p-6 md:p-8">
          <div className="flex items-center justify-between mb-8">
            <button onClick={prevMonth} className="w-10 h-10 rounded-full bg-[#1a1a1a] border border-[#2d2d2d] flex items-center justify-center text-[#a0a0a0] hover:text-[#d4a574] hover:border-[#d4a574] transition-all duration-300">
              <i className="fas fa-chevron-left"></i>
            </button>
            <h3 className="text-xl font-bold text-[#f5f5f5] font-serif">{MONTH_NAMES[currentMonth]} {currentYear}</h3>
            <button onClick={nextMonth} className="w-10 h-10 rounded-full bg-[#1a1a1a] border border-[#2d2d2d] flex items-center justify-center text-[#a0a0a0] hover:text-[#d4a574] hover:border-[#d4a574] transition-all duration-300">
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 mb-3">
            {DAY_LABELS.map((day) => (
              <div key={day} className="text-center text-xs font-semibold text-[#6b6b6b] py-2 uppercase tracking-wider">{day}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {days.map((dayData, idx) => {
              if (!dayData) return <div key={idx} className="aspect-square"></div>;
              const isSelected = selectedDate && dayData.date.toDateString() === selectedDate.toDateString();
              const isHovered = hoveredDay === dayData.day && !dayData.isPast;
              return (
                <button key={idx} onClick={() => !dayData.isPast && onSelect(dayData.date)} onMouseEnter={() => setHoveredDay(dayData.day)} onMouseLeave={() => setHoveredDay(null)} disabled={dayData.isPast}
                  className={`aspect-square rounded-xl flex items-center justify-center text-sm font-medium transition-all duration-200
                    ${dayData.isPast ? 'opacity-20 cursor-not-allowed text-[#3d3d3d]' : 'text-[#a0a0a0]'}
                    ${dayData.isToday ? 'border-2 border-[#c9956c] font-bold text-[#d4a574]' : ''}
                    ${isSelected ? 'bg-[#b8845c] text-white' : ''}
                    ${isHovered && !isSelected && !dayData.isPast ? 'bg-[rgba(212,165,116,0.1)] text-[#d4a574]' : ''}`}>
                  {dayData.day}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-6 mt-6 pt-6 border-t border-[#2d2d2d]">
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded border-2 border-[#c9956c]"></div><span className="text-xs text-[#6b6b6b]">Today</span></div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-[#c9956c]"></div><span className="text-xs text-[#6b6b6b]">Selected</span></div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-[#1a1a1a] border border-[#2d2d2d]"></div><span className="text-xs text-[#6b6b6b]">Unavailable</span></div>
          </div>
        </div>
      </div>

      {selectedDate && (
        <div className="text-center mt-8 animate-fade-in">
          <div className="inline-flex items-center gap-3 bg-[rgba(212,165,116,0.1)] border border-[rgba(212,165,116,0.2)] rounded-full px-6 py-3">
            <i className="far fa-calendar-check text-[#d4a574]"></i>
            <span className="text-[#f5f5f5] font-semibold">{formatDate(selectedDate)}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default DateStep;