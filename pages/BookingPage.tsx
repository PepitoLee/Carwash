import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { STAFF_MEMBERS, BOOKING_TIMES } from '../constants';
import { Staff, AppRoute } from '../types';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

// New visual components
import { BookingStepper } from '../components/BookingStepper';
import { DateSelector } from '../components/DateSelector';
import { TimeSlotSelector } from '../components/TimeSlotSelector';
import { StaffCard } from '../components/StaffCard';
import { TicketModal } from '../components/TicketModal';
import { RippleButton } from '../components/RippleButton';
import { PageTransition } from '../components/PageTransition';
import { useConfetti } from '../components/ConfettiEffect';
import { useHapticFeedback } from '../hooks/useHapticFeedback';

enum BookingStep {
  DATE_TIME,
  STAFF,
  CONFIRMATION
}

export const BookingPage: React.FC = () => {
  const navigate = useNavigate();
  const { celebrate } = useConfetti();
  const haptic = useHapticFeedback();

  const [step, setStep] = useState<BookingStep>(BookingStep.DATE_TIME);
  const [selectedDate, setSelectedDate] = useState<number>(0);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);
  const [showTicket, setShowTicket] = useState(false);

  // Carousel State
  const [currentStaffIndex, setCurrentStaffIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  // Enhanced dates with availability levels
  const dates = [
    { day: 'HOY', num: 12, label: 'OCT', available: true, availabilityLevel: 'high' as const, slotsRemaining: 8 },
    { day: 'MAÑ', num: 13, label: 'OCT', available: true, availabilityLevel: 'high' as const, slotsRemaining: 6 },
    { day: 'JUE', num: 14, label: 'OCT', available: true, availabilityLevel: 'medium' as const, slotsRemaining: 4 },
    { day: 'VIE', num: 15, label: 'OCT', available: true, availabilityLevel: 'low' as const, slotsRemaining: 2 },
    { day: 'SÁB', num: 16, label: 'OCT', available: true, availabilityLevel: 'high' as const, slotsRemaining: 10 },
  ];

  const morningSlots = BOOKING_TIMES.filter(t => parseInt(t.time) < 12);
  const afternoonSlots = BOOKING_TIMES.filter(t => parseInt(t.time) >= 12);

  // Initialize selected staff
  useEffect(() => {
    if (STAFF_MEMBERS.length > 0 && !selectedStaff) {
      setSelectedStaff(STAFF_MEMBERS[0]);
    }
  }, [selectedStaff]);

  // Update selected staff when index changes
  useEffect(() => {
    setSelectedStaff(STAFF_MEMBERS[currentStaffIndex]);
  }, [currentStaffIndex]);

  const handleNext = () => {
    if (step === BookingStep.DATE_TIME && selectedTime) {
      haptic.mediumTap();
      setStep(BookingStep.STAFF);
    } else if (step === BookingStep.STAFF && selectedStaff) {
      haptic.success();
      setStep(BookingStep.CONFIRMATION);
      celebrate();
      toast.success('¡Reserva confirmada exitosamente!');
    }
  };

  const handleBack = () => {
    haptic.lightTap();
    if (step === BookingStep.CONFIRMATION) setStep(BookingStep.STAFF);
    else if (step === BookingStep.STAFF) setStep(BookingStep.DATE_TIME);
    else navigate(AppRoute.HOME);
  };

  // Carousel Logic
  const nextStaff = () => {
    if (currentStaffIndex < STAFF_MEMBERS.length - 1) {
      haptic.selection();
      setCurrentStaffIndex(prev => prev + 1);
    }
  };

  const prevStaff = () => {
    if (currentStaffIndex > 0) {
      haptic.selection();
      setCurrentStaffIndex(prev => prev - 1);
    }
  };

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) nextStaff();
    if (isRightSwipe) prevStaff();
  };

  // Get position for staff card
  const getStaffPosition = (index: number): 'prev' | 'active' | 'next' | 'hidden' => {
    const offset = index - currentStaffIndex;
    if (offset === 0) return 'active';
    if (offset === -1) return 'prev';
    if (offset === 1) return 'next';
    return 'hidden';
  };

  return (
    <PageTransition>
      <main className="min-h-screen pb-40 pt-6 px-6 relative overflow-hidden flex flex-col bg-[#020617] text-white" aria-label="Reservar servicio">
        {/* Background Effects */}
        <div className="fixed top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black z-0 pointer-events-none" aria-hidden="true" />
        <motion.div
          className="fixed top-[-20%] right-[-20%] w-[500px] h-[500px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none"
          animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.15, 0.1] }}
          transition={{ duration: 4, repeat: Infinity }}
          aria-hidden="true"
        />

        {/* Header Container */}
        <div className="w-full max-w-4xl mx-auto z-20 relative">
          {/* Back Button & Stepper */}
          <header className="flex items-center justify-between mb-6">
            <motion.button
              onClick={handleBack}
              className="w-10 h-10 rounded-full bg-white/5 backdrop-blur-md border border-white/10 flex items-center justify-center text-slate-300 hover:bg-white/10 transition-all"
              aria-label={step === BookingStep.DATE_TIME ? 'Volver al inicio' : 'Volver al paso anterior'}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </motion.button>

            {/* New animated stepper */}
            <div className="flex-1 max-w-xs mx-4">
              <BookingStepper currentStep={step} />
            </div>
          </header>

          <div className="flex-1 relative z-10 flex flex-col min-h-[500px]">
            <AnimatePresence mode="wait">
              {/* Step 1: Date & Time */}
              {step === BookingStep.DATE_TIME && (
                <motion.section
                  key="datetime"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  aria-labelledby="date-time-heading"
                >
                  <h1 id="date-time-heading" className="text-3xl font-black mb-1">Elige Turno</h1>
                  <p className="text-slate-400 text-sm mb-8">Sincroniza tu agenda con nosotros.</p>

                  {/* Enhanced Date Selector */}
                  <div className="mb-8">
                    <DateSelector
                      dates={dates}
                      selectedIndex={selectedDate}
                      onSelect={setSelectedDate}
                    />
                  </div>

                  {/* Enhanced Time Slots */}
                  <div className="space-y-6">
                    <TimeSlotSelector
                      slots={morningSlots}
                      selectedTime={selectedTime}
                      onSelect={setSelectedTime}
                      period="morning"
                    />
                    <TimeSlotSelector
                      slots={afternoonSlots}
                      selectedTime={selectedTime}
                      onSelect={setSelectedTime}
                      period="afternoon"
                    />
                  </div>
                </motion.section>
              )}

              {/* Step 2: Staff Selection */}
              {step === BookingStep.STAFF && (
                <motion.section
                  key="staff"
                  className="flex flex-col h-full"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  aria-labelledby="staff-heading"
                >
                  <div className="text-center mb-6">
                    <h1 id="staff-heading" className="text-3xl font-black mb-1">Expertos</h1>
                    <p className="text-slate-400 text-sm">Desliza para seleccionar tu especialista.</p>
                  </div>

                  {/* 3D Carousel with new StaffCard */}
                  <div
                    className="relative flex-1 flex items-center justify-center min-h-[400px]"
                    style={{ perspective: 1000 }}
                    onTouchStart={onTouchStart}
                    onTouchMove={onTouchMove}
                    onTouchEnd={onTouchEnd}
                    role="region"
                    aria-label="Carrusel de especialistas"
                  >
                    {/* Navigation Arrows */}
                    <AnimatePresence>
                      {currentStaffIndex > 0 && (
                        <motion.button
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          onClick={prevStaff}
                          className="absolute left-0 z-30 p-3 bg-white/10 rounded-full hover:bg-white/20 backdrop-blur-md border border-white/10"
                          aria-label="Ver especialista anterior"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <ChevronLeft size={24} aria-hidden="true" />
                        </motion.button>
                      )}
                    </AnimatePresence>

                    <AnimatePresence>
                      {currentStaffIndex < STAFF_MEMBERS.length - 1 && (
                        <motion.button
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          onClick={nextStaff}
                          className="absolute right-0 z-30 p-3 bg-white/10 rounded-full hover:bg-white/20 backdrop-blur-md border border-white/10"
                          aria-label="Ver siguiente especialista"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <ChevronRight size={24} aria-hidden="true" />
                        </motion.button>
                      )}
                    </AnimatePresence>

                    {/* Staff Cards */}
                    <div
                      className="relative w-full h-[450px] flex items-center justify-center"
                      style={{ transformStyle: 'preserve-3d' }}
                      aria-live="polite"
                    >
                      {STAFF_MEMBERS.map((staff, index) => {
                        const position = getStaffPosition(index);
                        if (position === 'hidden') return null;

                        return (
                          <StaffCard
                            key={staff.id}
                            staff={staff}
                            isSelected={selectedStaff?.id === staff.id}
                            isActive={position === 'active'}
                            position={position}
                            onSelect={() => setSelectedStaff(staff)}
                          />
                        );
                      })}
                    </div>

                    {/* Carousel indicators */}
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-2">
                      {STAFF_MEMBERS.map((_, index) => (
                        <motion.button
                          key={index}
                          onClick={() => setCurrentStaffIndex(index)}
                          className={`w-2 h-2 rounded-full transition-colors ${
                            index === currentStaffIndex ? 'bg-cyan-400' : 'bg-slate-700'
                          }`}
                          whileHover={{ scale: 1.2 }}
                          aria-label={`Ir al especialista ${index + 1}`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Screen reader announcement */}
                  <div className="sr-only" aria-live="polite">
                    Mostrando especialista {currentStaffIndex + 1} de {STAFF_MEMBERS.length}: {selectedStaff?.name}
                  </div>
                </motion.section>
              )}

              {/* Step 3: Confirmation */}
              {step === BookingStep.CONFIRMATION && (
                <motion.section
                  key="confirmation"
                  className="flex-1 flex flex-col items-center justify-center relative z-20"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, type: 'spring' }}
                  aria-labelledby="confirmation-heading"
                >
                  <motion.div
                    className="relative w-full max-w-sm bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 text-center shadow-2xl overflow-hidden"
                    initial={{ y: 50 }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
                  >
                    {/* Decorative Glow */}
                    <motion.div
                      className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-500/10 pointer-events-none"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                      aria-hidden="true"
                    />

                    <div className="relative z-10">
                      {/* Success Header with animation */}
                      <motion.div
                        className="mb-6"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                      >
                        <h2 id="confirmation-heading" className="text-3xl font-black text-white mb-1 tracking-tight">
                          ¡Confirmado!
                        </h2>
                        <p className="text-cyan-400 font-bold text-xs uppercase tracking-widest">Reserva Exitosa</p>
                      </motion.div>

                      {/* QR Code Section */}
                      <motion.div
                        className="bg-white p-4 rounded-2xl inline-block shadow-[0_0_30px_rgba(255,255,255,0.1)] mb-6 relative group"
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
                        whileHover={{ scale: 1.05 }}
                      >
                        <img
                          src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=IWASH-${dates[selectedDate].num}-${selectedTime}`}
                          className="w-48 h-48 mix-blend-multiply"
                          alt={`Código QR de reserva`}
                        />
                        <motion.div
                          className="absolute left-4 right-4 h-0.5 bg-cyan-500"
                          initial={{ top: 16 }}
                          animate={{ top: [16, 180, 16] }}
                          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                          aria-hidden="true"
                        />
                      </motion.div>

                      {/* Action Buttons */}
                      <motion.div
                        className="space-y-3"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                      >
                        <RippleButton
                          variant="secondary"
                          fullWidth
                          onClick={() => setShowTicket(true)}
                        >
                          Ver Detalles del Ticket
                        </RippleButton>

                        <RippleButton
                          variant="primary"
                          fullWidth
                          onClick={() => navigate(AppRoute.HOME)}
                        >
                          Volver al Inicio
                        </RippleButton>
                      </motion.div>
                    </div>
                  </motion.div>

                  {/* Ticket Modal */}
                  <TicketModal
                    isOpen={showTicket}
                    onClose={() => setShowTicket(false)}
                    bookingData={{
                      date: dates[selectedDate],
                      time: selectedTime || '',
                      staff: selectedStaff,
                      service: 'Lavado Premium',
                      price: 'S/ 45.00',
                    }}
                  />
                </motion.section>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Primary Action Button */}
        <AnimatePresence>
          {step !== BookingStep.CONFIRMATION && (
            <motion.div
              className="fixed bottom-28 left-0 right-0 px-6 z-40 flex justify-center"
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
            >
              <RippleButton
                disabled={step === BookingStep.DATE_TIME && !selectedTime}
                onClick={handleNext}
                size="lg"
                fullWidth
                className="max-w-sm !rounded-[2rem] !h-16 !text-lg flex items-center justify-between !px-2 !pl-8"
              >
                <span>CONTINUAR</span>
                <div className="w-12 h-12 bg-slate-950 rounded-full flex items-center justify-center text-white">
                  <ArrowRight size={24} />
                </div>
              </RippleButton>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </PageTransition>
  );
};

export default BookingPage;
