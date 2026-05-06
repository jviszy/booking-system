import React, { useState } from 'react';

const DetailsStep = ({ formData, onChange, errors }) => {
  const [focusedField, setFocusedField] = useState(null);

  return (
    <div className="animate-slide-up">
      <div className="text-center mb-10">
        <p className="text-[#d4a574] text-sm font-semibold tracking-[0.2em] uppercase mb-3">Personal Details</p>
        <h2 className="text-4xl md:text-5xl font-bold text-[#f5f5f5] mb-4 font-serif">Tell Us About You</h2>
        <p className="text-[#a0a0a0] max-w-md mx-auto">We'll send you a confirmation and reminder before your appointment</p>
      </div>

      <div className="max-w-lg mx-auto">
        <div className="card-luxury rounded-2xl p-8">
          <div className="space-y-6">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-semibold text-[#a0a0a0] mb-2 uppercase tracking-wider text-xs">
                Full Name <span className="text-[#c9956c]">*</span>
              </label>
              <div className="relative">
                <i className={`fas fa-user absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-300 ${focusedField === 'name' ? 'text-[#d4a574]' : 'text-[#6b6b6b]'}`}></i>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => onChange('name', e.target.value)}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="John Doe"
                  className={`input-dark w-full pl-11 pr-4 py-3.5 rounded-xl text-[#f5f5f5] placeholder-[#3d3d3d] ${
                    errors.name ? 'border-red-500/50 bg-red-500/5' : ''
                  } focus:input-dark-focus`}
                />
              </div>
              {errors.name && (
                <p className="text-red-400 text-xs mt-2 flex items-center gap-1">
                  <i className="fas fa-exclamation-circle"></i> {errors.name}
                </p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold text-[#a0a0a0] mb-2 uppercase tracking-wider text-xs">
                Phone Number <span className="text-[#c9956c]">*</span>
              </label>
              <div className="relative">
                <i className={`fas fa-phone absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-300 ${focusedField === 'phone' ? 'text-[#d4a574]' : 'text-[#6b6b6b]'}`}></i>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => onChange('phone', e.target.value)}
                  onFocus={() => setFocusedField('phone')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="(555) 123-4567"
                  className={`input-dark w-full pl-11 pr-4 py-3.5 rounded-xl text-[#f5f5f5] placeholder-[#3d3d3d] ${
                    errors.phone ? 'border-red-500/50 bg-red-500/5' : ''
                  } focus:input-dark-focus`}
                />
              </div>
              {errors.phone && (
                <p className="text-red-400 text-xs mt-2 flex items-center gap-1">
                  <i className="fas fa-exclamation-circle"></i> {errors.phone}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-[#a0a0a0] mb-2 uppercase tracking-wider text-xs">
                Email <span className="text-[#6b6b6b] font-normal">(optional)</span>
              </label>
              <div className="relative">
                <i className={`fas fa-envelope absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-300 ${focusedField === 'email' ? 'text-[#d4a574]' : 'text-[#6b6b6b]'}`}></i>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => onChange('email', e.target.value)}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="john@example.com"
                  className="input-dark w-full pl-11 pr-4 py-3.5 rounded-xl text-[#f5f5f5] placeholder-[#3d3d3d] focus:input-dark-focus"
                />
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-semibold text-[#a0a0a0] mb-2 uppercase tracking-wider text-xs">
                Special Requests <span className="text-[#6b6b6b] font-normal">(optional)</span>
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => onChange('notes', e.target.value)}
                onFocus={() => setFocusedField('notes')}
                onBlur={() => setFocusedField(null)}
                placeholder="Allergies, preferred products, or any special requests..."
                rows="3"
                className="input-dark w-full px-4 py-3.5 rounded-xl text-[#f5f5f5] placeholder-[#3d3d3d] resize-none focus:input-dark-focus"
              ></textarea>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailsStep;
