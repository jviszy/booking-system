import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import ServiceStep from './components/ServiceStep';
import DateStep from './components/DateStep';
import TimeStep from './components/TimeStep';
import DetailsStep from './components/DetailsStep';
import ConfirmationStep from './components/ConfirmationStep';
import SuccessScreen from './components/SuccessScreen';
import MyBookingsModal from './components/MyBookingsModal';
import NavigationFooter from './components/NavigationFooter';
import { isValidPhone, generateBookingId, saveToStorage, loadFromStorage, triggerShake } from './utils/helpers';

const TOTAL_STEPS = 5;

function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedBarber, setSelectedBarber] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', notes: '' });
  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [showBookings, setShowBookings] = useState(false);
  const [savedBookings, setSavedBookings] = useState([]);

  useEffect(() => {
    const loaded = loadFromStorage();
    setSavedBookings(loaded);
  }, []);

  const handleFormChange = useCallback((field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => { const next = { ...prev }; delete next[field]; return next; });
    }
  }, [errors]);

  const validateStep = useCallback(() => {
    const newErrors = {};
    switch (currentStep) {
      case 0: if (!selectedService) newErrors.service = 'Please select a service'; break;
      case 1: if (!selectedDate) newErrors.date = 'Please select a date'; break;
      case 2: if (!selectedTime) newErrors.time = 'Please select a time'; break;
      case 3:
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
        else if (!isValidPhone(formData.phone)) newErrors.phone = 'Please enter a valid phone number';
        break;
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [currentStep, selectedService, selectedDate, selectedTime, formData]);

  const canProceed = useCallback(() => {
    switch (currentStep) {
      case 0: return !!selectedService && !!selectedBarber;
      case 1: return !!selectedDate;
      case 2: return !!selectedTime;
      case 3: return formData.name.trim() && formData.phone.trim();
      default: return true;
    }
  }, [currentStep, selectedService, selectedBarber, selectedDate, selectedTime, formData]);

  const handleNext = useCallback(() => {
    if (validateStep()) {
      if (currentStep < TOTAL_STEPS - 1) setCurrentStep((prev) => prev + 1);
    } else {
      triggerShake('.animate-slide-up');
    }
  }, [currentStep, validateStep]);

  const handleBack = useCallback(() => {
    if (currentStep > 0) setCurrentStep((prev) => prev - 1);
  }, [currentStep]);

  const handleConfirm = useCallback(() => {
    const booking = {
      id: generateBookingId(),
      service: selectedService,
      barber: selectedBarber,
      date: selectedDate,
      time: selectedTime,
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      notes: formData.notes,
      createdAt: new Date().toISOString()
    };
    const updatedBookings = [...savedBookings, booking];
    setSavedBookings(updatedBookings);
    saveToStorage(updatedBookings);
    setConfirmedBooking(booking);
    setShowSuccess(true);
  }, [selectedService, selectedBarber, selectedDate, selectedTime, formData, savedBookings]);

  const handleCancelBooking = useCallback((bookingId) => {
    const updated = savedBookings.filter((b) => b.id !== bookingId);
    setSavedBookings(updated);
    saveToStorage(updated);
  }, [savedBookings]);

  const handleNewBooking = useCallback(() => {
    setCurrentStep(0);
    setSelectedService(null);
    setSelectedBarber(null);
    setSelectedDate(null);
    setSelectedTime(null);
    setFormData({ name: '', phone: '', email: '', notes: '' });
    setErrors({});
    setShowSuccess(false);
    setConfirmedBooking(null);
  }, []);

  if (showSuccess && confirmedBooking) {
    return (
      <div className="min-h-screen bg-[#0f0f0f]">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <SuccessScreen booking={confirmedBooking} onNewBooking={handleNewBooking} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f0f0f] flex flex-col">
      <Header currentStep={currentStep} totalSteps={TOTAL_STEPS} />
      <div className="max-w-4xl mx-auto px-4 w-full flex justify-end mt-4">
        <button
          onClick={() => setShowBookings(true)}
          className="flex items-center gap-2 px-4 py-2 bg-[#1e1e1e] rounded-xl border border-[#2d2d2d] text-sm font-medium text-[#a0a0a0] hover:bg-[#2a2a2a] hover:text-[#f5f5f5] hover:border-[#3d3d3d] transition-all duration-300"
        >
          <i className="fas fa-calendar-alt text-[#d4a574]"></i>
          <span>My Bookings</span>
          {savedBookings.length > 0 && (
            <span className="bg-[#c9956c] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
              {savedBookings.length}
            </span>
          )}
        </button>
      </div>
      <main className="flex-1 max-w-4xl mx-auto px-4 py-8 w-full pb-24">
        {currentStep === 0 && (
          <ServiceStep selectedService={selectedService} onSelect={setSelectedService} selectedBarber={selectedBarber} onSelectBarber={setSelectedBarber} />
        )}
        {currentStep === 1 && (
          <DateStep selectedDate={selectedDate} onSelect={setSelectedDate} />
        )}
        {currentStep === 2 && (
          <TimeStep selectedTime={selectedTime} onSelect={setSelectedTime} selectedDate={selectedDate} />
        )}
        {currentStep === 3 && (
          <DetailsStep formData={formData} onChange={handleFormChange} errors={errors} />
        )}
        {currentStep === 4 && (
          <ConfirmationStep booking={{ service: selectedService, barber: selectedBarber, date: selectedDate, time: selectedTime, ...formData }} onConfirm={handleConfirm} onBack={() => setCurrentStep(3)} />
        )}
      </main>
      <NavigationFooter currentStep={currentStep} totalSteps={TOTAL_STEPS} canProceed={canProceed} onNext={handleNext} onBack={handleBack} />
      {showBookings && (
        <MyBookingsModal bookings={savedBookings} onClose={() => setShowBookings(false)} onCancel={handleCancelBooking} />
      )}
    </div>
  );
}

export default App;