import React, { useState } from 'react';
import { SERVICES, BARBERS, TESTIMONIALS } from '../data/services';

const ServiceStep = ({ selectedService, onSelect, selectedBarber, onSelectBarber }) => {
  const [hoveredService, setHoveredService] = useState(null);

  return (
    <div className="animate-slide-up">
      {/* Hero Text */}
      <div className="text-center mb-10">
        <p className="text-[#d4a574] text-sm font-semibold tracking-[0.2em] uppercase mb-3">Our Services</p>
        <h2 className="text-4xl md:text-5xl font-bold text-[#f5f5f5] mb-4 font-serif">Choose Your Experience</h2>
        <p className="text-[#a0a0a0] max-w-md mx-auto">Every service includes a complimentary beverage and hot towel treatment</p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
        {SERVICES.map((service) => {
          const isSelected = selectedService?.id === service.id;
          const isHovered = hoveredService === service.id;

          return (
            <div
              key={service.id}
              onClick={() => onSelect(service)}
              onMouseEnter={() => setHoveredService(service.id)}
              onMouseLeave={() => setHoveredService(null)}
              className={`cursor-pointer rounded-2xl overflow-hidden card-luxury ${
                isSelected ? 'card-luxury-selected' : ''
              } ${isHovered && !isSelected ? 'card-luxury-hover' : ''}`}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.name}
                  className={`w-full h-full object-cover transition-transform duration-700 ${isHovered ? 'scale-110' : 'scale-100'}`}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1e1e1e] via-transparent to-transparent"></div>
                {service.tag && (
                  <span className="absolute top-4 right-4 bg-[#c9956c] text-white text-xs font-bold px-3 py-1 rounded-full">
                    {service.tag}
                  </span>
                )}
                {isSelected && (
                  <div className="absolute top-4 left-4 w-8 h-8 bg-[#c9956c] rounded-full flex items-center justify-center">
                    <i className="fas fa-check text-white text-sm"></i>
                  </div>
                )}
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-[#f5f5f5] text-lg">{service.name}</h3>
                  <span className="text-gradient-gold font-bold text-xl">{service.price}</span>
                </div>
                <p className="text-[#a0a0a0] text-sm mb-3">{service.description}</p>
                <div className="flex items-center gap-4 text-xs text-[#6b6b6b]">
                  <span className="flex items-center gap-1.5">
                    <i className="far fa-clock text-[#d4a574]"></i> {service.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <i className={`fas ${service.icon} text-[#d4a574]`}></i> Available
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Barber Selection */}
      {selectedService && (
        <div className="animate-slide-up mb-12">
          <div className="text-center mb-6">
            <p className="text-[#d4a574] text-sm font-semibold tracking-[0.2em] uppercase mb-2">Select Your Barber</p>
            <h3 className="text-2xl font-bold text-[#f5f5f5] font-serif">Who Will Serve You?</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {BARBERS.map((barber) => (
              <div
                key={barber.id}
                onClick={() => onSelectBarber(barber)}
                className={`cursor-pointer rounded-xl p-5 card-luxury text-center ${
                  selectedBarber?.id === barber.id ? 'card-luxury-selected' : ''
                } hover:border-[#d4a574] transition-all duration-300`}
              >
                <div className="relative w-20 h-20 mx-auto mb-3">
                  <img
                    src={barber.image}
                    alt={barber.name}
                    className="w-full h-full rounded-full object-cover border-2 border-[#3d3d3d]"
                  />
                  {selectedBarber?.id === barber.id && (
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-[#c9956c] rounded-full flex items-center justify-center">
                      <i className="fas fa-check text-white text-xs"></i>
                    </div>
                  )}
                </div>
                <h4 className="font-bold text-[#f5f5f5] mb-1">{barber.name}</h4>
                <p className="text-[#d4a574] text-xs font-medium mb-2">{barber.role}</p>
                <p className="text-[#6b6b6b] text-xs mb-2">{barber.specialty}</p>
                <div className="flex items-center justify-center gap-1 text-xs">
                  <i className="fas fa-star text-[#d4a574]"></i>
                  <span className="text-[#f5f5f5] font-semibold">{barber.rating}</span>
                  <span className="text-[#6b6b6b]">({barber.reviews})</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Testimonials */}
      <div className="mt-8 pt-8 border-t border-[#2d2d2d]">
        <div className="text-center mb-6">
          <p className="text-[#d4a574] text-sm font-semibold tracking-[0.2em] uppercase mb-2">Client Love</p>
          <h3 className="text-xl font-bold text-[#f5f5f5] font-serif">What Gentlemen Say</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="card-luxury rounded-xl p-5 hover:border-[#3d3d3d] transition-all duration-300">
              <div className="flex gap-1 mb-3">
                {[...Array(t.rating)].map((_, j) => (
                  <i key={j} className="fas fa-star text-[#d4a574] text-xs"></i>
                ))}
              </div>
              <p className="text-[#a0a0a0] text-sm italic mb-3 leading-relaxed">"{t.text}"</p>
              <div className="flex justify-between items-center">
                <span className="text-[#f5f5f5] text-sm font-semibold">{t.name}</span>
                <span className="text-[#6b6b6b] text-xs">{t.service}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceStep;
