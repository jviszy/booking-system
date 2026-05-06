export const generateCalendarDays = (year, month) => {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const days = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    days.push({ day, date, isPast: date < today, isToday: date.getTime() === today.getTime() });
  }
  return days;
};

export const formatDate = (date) => {
  if (!date) return '';
  return date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
};

export const generateBookingId = () => {
  return 'BK' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substr(2, 4).toUpperCase();
};

export const getBookedSlots = (date, timeSlots) => {
  if (!date) return [];
  const seed = date.getDate() + date.getMonth();
  const booked = [];
  for (let i = seed % 5; i < timeSlots.length; i += 4) booked.push(timeSlots[i]);
  return booked;
};

export const isValidPhone = (phone) => {
  const cleaned = phone.replace(/[\s\-\+\(\)]/g, '');
  return /^[\d]{10,}$/.test(cleaned);
};

export const saveToStorage = (bookings) => {
  try {
    localStorage.setItem('barbershop_bookings', JSON.stringify(bookings));
    return true;
  } catch (e) {
    console.error('Failed to save bookings:', e);
    return false;
  }
};

export const loadFromStorage = () => {
  try {
    const saved = localStorage.getItem('barbershop_bookings');
    if (saved) return JSON.parse(saved).map(b => ({ ...b, date: new Date(b.date) }));
  } catch (e) {
    console.error('Failed to load bookings:', e);
  }
  return [];
};

export const createConfetti = (count = 50) => {
  const colors = ['#d4a574', '#b8845c', '#a0704a', '#c9956c', '#e0cec7', '#45322a'];
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const confetti = document.createElement('div');
      confetti.style.cssText = `position:fixed;left:${Math.random() * 100}vw;width:${Math.random() * 8 + 6}px;height:${Math.random() * 8 + 6}px;background:${colors[Math.floor(Math.random() * colors.length)]};border-radius:${Math.random() > 0.5 ? '50%' : '0'};animation:confetti-fall ${Math.random() * 2 + 2}s ease-out forwards;z-index:9999;`;
      document.body.appendChild(confetti);
      setTimeout(() => confetti.remove(), 4000);
    }, i * 50);
  }
};

export const triggerShake = (selector = '.animate-slide-up') => {
  const el = document.querySelector(selector);
  if (el) {
    el.classList.add('animate-shake');
    setTimeout(() => el.classList.remove('animate-shake'), 500);
  }
};
