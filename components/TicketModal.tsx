import React, { useEffect, useId } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, User, MapPin, Sparkles, QrCode, CheckCircle } from 'lucide-react';
import { Staff } from '../types';
import { useConfetti } from './ConfettiEffect';
import { useHapticFeedback } from '../hooks/useHapticFeedback';

interface TicketModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookingData: {
    date: { day: string; num: number; label: string };
    time: string;
    staff: Staff | null;
    service?: string;
    price?: string;
  };
}

// Animated detail row
const DetailRow: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: string;
  delay?: number;
}> = ({ icon, label, value, delay = 0 }) => (
  <motion.div
    className="flex items-center justify-between py-3 border-b border-dashed border-slate-700/50 last:border-0"
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay, duration: 0.3 }}
  >
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-cyan-400">
        {icon}
      </div>
      <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">{label}</span>
    </div>
    <span className="text-white font-bold">{value}</span>
  </motion.div>
);

export const TicketModal: React.FC<TicketModalProps> = ({
  isOpen,
  onClose,
  bookingData,
}) => {
  const modalTitleId = useId();
  const { celebrate } = useConfetti();
  const haptic = useHapticFeedback();

  // Trigger confetti on open
  useEffect(() => {
    if (isOpen) {
      haptic.success();
      const timer = setTimeout(() => {
        celebrate();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isOpen, celebrate, haptic]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const qrData = `IWASH-${bookingData.date.num}-${bookingData.time}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby={modalTitleId}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/90 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-label="Cerrar modal"
          />

          {/* Ticket Container */}
          <motion.div
            className="relative w-full max-w-sm z-10"
            initial={{ y: -100, rotateX: 45, opacity: 0 }}
            animate={{ y: 0, rotateX: 0, opacity: 1 }}
            exit={{ y: 100, rotateX: -20, opacity: 0, scale: 0.9 }}
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 25,
            }}
            style={{ perspective: 1000 }}
          >
            {/* Ticket */}
            <div className="relative bg-gradient-to-b from-slate-900 to-slate-950 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl">
              {/* Ticket notches (decorative) */}
              <div className="absolute left-0 top-1/2 w-4 h-8 bg-black rounded-r-full -translate-y-1/2 -translate-x-1/2" aria-hidden="true" />
              <div className="absolute right-0 top-1/2 w-4 h-8 bg-black rounded-l-full -translate-y-1/2 translate-x-1/2" aria-hidden="true" />

              {/* Close button */}
              <motion.button
                className="absolute top-4 right-4 p-2 bg-white/5 hover:bg-white/10 rounded-full text-slate-400 hover:text-white transition-colors z-20"
                onClick={onClose}
                aria-label="Cerrar"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <X size={20} />
              </motion.button>

              {/* Header */}
              <div className="p-6 pb-4 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border-b border-dashed border-slate-700/50">
                <motion.div
                  className="flex items-center justify-center mb-4"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.2 }}
                >
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/30">
                    <CheckCircle size={32} className="text-white" />
                  </div>
                </motion.div>

                <motion.div
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <h2 id={modalTitleId} className="text-2xl font-black text-white mb-1">
                    ¡Reserva Confirmada!
                  </h2>
                  <p className="text-cyan-400 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-1">
                    <Sparkles size={12} />
                    Ticket de Servicio
                    <Sparkles size={12} />
                  </p>
                </motion.div>
              </div>

              {/* QR Code Section */}
              <div className="px-6 py-6 flex justify-center">
                <motion.div
                  className="relative bg-white p-3 rounded-2xl shadow-lg"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.4 }}
                >
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${qrData}`}
                    className="w-32 h-32"
                    alt={`Código QR de reserva: ${qrData}`}
                  />

                  {/* Scan line effect */}
                  <motion.div
                    className="absolute left-3 right-3 h-0.5 bg-cyan-500"
                    initial={{ top: 12, opacity: 0 }}
                    animate={{ top: [12, 140, 12], opacity: [0, 0.7, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear', delay: 0.8 }}
                    aria-hidden="true"
                  />
                </motion.div>
              </div>

              {/* Staff Info */}
              {bookingData.staff && (
                <motion.div
                  className="mx-6 mb-4 p-4 bg-slate-800/50 rounded-xl border border-white/5 flex items-center gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <motion.img
                    src={bookingData.staff.avatarUrl}
                    alt={`Foto de ${bookingData.staff.name}`}
                    className="w-14 h-14 rounded-xl object-cover border-2 border-cyan-500/30"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', delay: 0.6 }}
                  />
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-0.5">
                      Tu Especialista
                    </p>
                    <p className="text-white font-bold text-lg leading-tight">{bookingData.staff.name}</p>
                    <p className="text-cyan-400 text-xs font-bold">{bookingData.staff.role}</p>
                  </div>
                </motion.div>
              )}

              {/* Booking Details */}
              <div className="px-6 pb-4">
                <DetailRow
                  icon={<Calendar size={16} />}
                  label="Fecha"
                  value={`${bookingData.date.day} ${bookingData.date.num} ${bookingData.date.label}`}
                  delay={0.6}
                />
                <DetailRow
                  icon={<Clock size={16} />}
                  label="Hora"
                  value={bookingData.time}
                  delay={0.7}
                />
                {bookingData.service && (
                  <DetailRow
                    icon={<Sparkles size={16} />}
                    label="Servicio"
                    value={bookingData.service}
                    delay={0.8}
                  />
                )}
              </div>

              {/* Price Footer */}
              <motion.div
                className="mx-6 mb-6 p-4 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-xl border border-cyan-500/20"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 }}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Total</p>
                    <p className="text-2xl font-black text-white">
                      {bookingData.price || 'S/ 45.00'}
                    </p>
                  </div>
                  <motion.div
                    className="bg-green-500/20 text-green-400 px-3 py-1.5 rounded-lg text-xs font-bold border border-green-500/30 flex items-center gap-1"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', delay: 1 }}
                  >
                    <CheckCircle size={14} />
                    Confirmado
                  </motion.div>
                </div>
              </motion.div>

              {/* Instructions */}
              <motion.div
                className="px-6 pb-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.1 }}
              >
                <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 flex items-start gap-3">
                  <div className="mt-0.5 text-amber-400">
                    <QrCode size={16} />
                  </div>
                  <p className="text-[11px] text-amber-200/80 leading-relaxed">
                    <span className="font-bold text-amber-400 block mb-0.5">Importante</span>
                    Presenta este código QR al momento de tu cita para validar tu reserva.
                  </p>
                </div>
              </motion.div>

              {/* Bottom decoration */}
              <div className="h-2 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500" aria-hidden="true" />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default TicketModal;
