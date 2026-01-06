import React, { useState, useId } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppRoute, UserProfile } from '../types';
import { CAR_DATABASE } from '../constants';
import { ChevronRight, Car, User, Sparkles, AlertCircle } from 'lucide-react';

export const OnboardingPage: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [model, setModel] = useState('');
  const [loading, setLoading] = useState(false);

  // Form validation states
  const [touched, setTouched] = useState({ name: false, model: false });
  const [errors, setErrors] = useState({ name: '', model: '' });

  // Unique IDs for accessibility
  const nameInputId = useId();
  const modelInputId = useId();
  const nameErrorId = useId();
  const modelErrorId = useId();

  const carBrands = Object.keys(CAR_DATABASE).filter(k => k !== 'Generic');

  // Validation functions
  const validateName = (value: string) => {
    if (!value.trim()) return 'El nombre es requerido';
    if (value.trim().length < 2) return 'El nombre debe tener al menos 2 caracteres';
    return '';
  };

  const validateModel = (value: string) => {
    if (!value.trim()) return 'El modelo es requerido';
    if (value.trim().length < 2) return 'El modelo debe tener al menos 2 caracteres';
    return '';
  };

  const handleNameChange = (value: string) => {
    setName(value);
    if (touched.name) {
      setErrors(prev => ({ ...prev, name: validateName(value) }));
    }
  };

  const handleModelChange = (value: string) => {
    setModel(value);
    if (touched.model) {
      setErrors(prev => ({ ...prev, model: validateModel(value) }));
    }
  };

  const handleNameBlur = () => {
    setTouched(prev => ({ ...prev, name: true }));
    setErrors(prev => ({ ...prev, name: validateName(name) }));
  };

  const handleModelBlur = () => {
    setTouched(prev => ({ ...prev, model: true }));
    setErrors(prev => ({ ...prev, model: validateModel(model) }));
  };

  const handleStep1Submit = () => {
    const nameError = validateName(name);
    setTouched(prev => ({ ...prev, name: true }));
    setErrors(prev => ({ ...prev, name: nameError }));

    if (!nameError) {
      setStep(2);
    }
  };

  const handleFinish = () => {
    if (!name || !selectedBrand || !model) return;

    setLoading(true);

    const newUser: UserProfile = {
      name: name,
      memberSince: new Date().toLocaleDateString('es-ES', { month: 'short', year: 'numeric' }),
      totalSavings: 0,
      washesCount: 0,
      membershipTier: 'Free',
      avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=400', // Default avatar
      vehicleBrand: selectedBrand,
      vehicleModel: model,
      vehicleImage: CAR_DATABASE[selectedBrand] || CAR_DATABASE['Generic']
    };

    // Simulate system configuration effect
    setTimeout(() => {
      // Save user
      localStorage.setItem('iwash_user', JSON.stringify(newUser));
      
      // Dispatch storage event to notify other components immediately
      window.dispatchEvent(new Event('storage'));
      
      // Navigate smoothly without reloading the page
      navigate(AppRoute.HOME);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#020617] relative overflow-hidden flex flex-col items-center justify-center p-6">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950 pointer-events-none"></div>
      <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50"></div>
      
      {/* Step 1: Identity */}
      {step === 1 && (
        <div className="w-full max-w-md animate-slide-up relative z-10">
          {/* Progress indicator */}
          <div className="flex justify-center gap-2 mb-8" role="progressbar" aria-valuenow={1} aria-valuemin={1} aria-valuemax={2} aria-label="Paso 1 de 2">
            <div className="w-8 h-1 rounded-full bg-cyan-500" />
            <div className="w-8 h-1 rounded-full bg-slate-700" />
          </div>

          <div className="mb-10 text-center">
            <div className="w-16 h-16 bg-cyan-500/10 rounded-2xl border border-cyan-500/20 flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(6,182,212,0.3)]" aria-hidden="true">
              <User size={32} className="text-cyan-400" />
            </div>
            <h1 className="text-3xl font-black text-white mb-2 tracking-tight">Identificación</h1>
            <p className="text-slate-400">¿Cómo deberíamos llamarte?</p>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); handleStep1Submit(); }} className="space-y-6">
            <div className="relative group">
              <label htmlFor={nameInputId} className="sr-only">Tu nombre</label>
              <input
                id={nameInputId}
                type="text"
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                onBlur={handleNameBlur}
                placeholder="Tu nombre (Ej. Eduardo)"
                className={`w-full bg-slate-900/50 border rounded-2xl p-5 text-xl text-center text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-bold ${
                  touched.name && errors.name ? 'input-error border-red-500' : 'border-white/10'
                }`}
                autoFocus
                aria-required="true"
                aria-invalid={touched.name && !!errors.name}
                aria-describedby={touched.name && errors.name ? nameErrorId : undefined}
                autoComplete="name"
              />
              <div className="absolute inset-0 rounded-2xl bg-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" aria-hidden="true" />

              {/* Error message */}
              {touched.name && errors.name && (
                <p id={nameErrorId} className="error-message mt-2 flex items-center justify-center" role="alert">
                  <AlertCircle size={14} className="mr-1" aria-hidden="true" />
                  {errors.name}
                </p>
              )}

              {/* Helper text */}
              {!errors.name && (
                <p className="helper-text text-center mt-2">Mínimo 2 caracteres</p>
              )}
            </div>

            <button
              type="submit"
              disabled={name.length < 2}
              className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-2xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-98 transition-all flex items-center justify-center"
              aria-label="Continuar al siguiente paso"
            >
              Continuar <ChevronRight className="ml-2" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}

      {/* Step 2: Vehicle */}
      {step === 2 && !loading && (
        <div className="w-full max-w-md animate-slide-up relative z-10">
          {/* Progress indicator */}
          <div className="flex justify-center gap-2 mb-8" role="progressbar" aria-valuenow={2} aria-valuemin={1} aria-valuemax={2} aria-label="Paso 2 de 2">
            <div className="w-8 h-1 rounded-full bg-cyan-500" />
            <div className="w-8 h-1 rounded-full bg-purple-500" />
          </div>

          <div className="mb-8 text-center">
            <div className="w-16 h-16 bg-purple-500/10 rounded-2xl border border-purple-500/20 flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(168,85,247,0.3)]" aria-hidden="true">
              <Car size={32} className="text-purple-400" />
            </div>
            <h1 className="text-3xl font-black text-white mb-2 tracking-tight">Tu Máquina</h1>
            <p className="text-slate-400">Personalizando tu experiencia...</p>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); handleFinish(); }} className="space-y-4">
            {/* Brand Selector */}
            <fieldset>
              <legend className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 block pl-2">
                Marca <span className="text-red-400">*</span>
              </legend>
              <div className="grid grid-cols-2 gap-3 mb-4" role="radiogroup" aria-label="Selecciona la marca de tu vehículo">
                {carBrands.map(brand => (
                  <button
                    key={brand}
                    type="button"
                    onClick={() => setSelectedBrand(brand)}
                    className={`p-3 rounded-xl border text-sm font-bold transition-all ${
                      selectedBrand === brand
                        ? 'bg-white text-slate-950 border-white shadow-[0_0_15px_rgba(255,255,255,0.3)] scale-105'
                        : 'bg-slate-800/50 text-slate-400 border-white/5 hover:bg-slate-800'
                    }`}
                    role="radio"
                    aria-checked={selectedBrand === brand}
                    aria-label={`Seleccionar ${brand}`}
                  >
                    {brand}
                  </button>
                ))}
              </div>
              {!selectedBrand && (
                <p className="helper-text pl-2">Selecciona la marca de tu vehículo</p>
              )}
            </fieldset>

            {/* Model Input */}
            <div className="relative">
              <label htmlFor={modelInputId} className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 block pl-2">
                Modelo <span className="text-red-400">*</span>
              </label>
              <input
                id={modelInputId}
                type="text"
                value={model}
                onChange={(e) => handleModelChange(e.target.value)}
                onBlur={handleModelBlur}
                placeholder="Ej. Corolla, Serie 3, Civic..."
                className={`w-full bg-slate-900/50 border rounded-2xl p-4 text-white placeholder-slate-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all font-medium ${
                  touched.model && errors.model ? 'input-error border-red-500' : 'border-white/10'
                }`}
                aria-required="true"
                aria-invalid={touched.model && !!errors.model}
                aria-describedby={touched.model && errors.model ? modelErrorId : undefined}
              />

              {/* Error message */}
              {touched.model && errors.model && (
                <p id={modelErrorId} className="error-message mt-2 pl-2" role="alert">
                  <AlertCircle size={14} className="mr-1" aria-hidden="true" />
                  {errors.model}
                </p>
              )}

              {/* Helper text */}
              {!errors.model && (
                <p className="helper-text pl-2 mt-2">Escribe el modelo de tu vehículo</p>
              )}
            </div>

            <button
              type="submit"
              disabled={!selectedBrand || model.length < 2}
              className="w-full py-4 mt-6 bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold rounded-2xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-98 transition-all flex items-center justify-center"
              aria-label="Finalizar configuración y crear cuenta"
            >
              <Sparkles size={18} className="mr-2" aria-hidden="true" />
              Finalizar Configuración
            </button>

            <button
              type="button"
              onClick={() => setStep(1)}
              className="w-full py-3 text-slate-500 text-sm font-medium hover:text-white transition-colors"
              aria-label="Volver al paso anterior"
            >
              Volver
            </button>
          </form>
        </div>
      )}

      {/* Step 3: Loading System */}
      {loading && (
        <div className="text-center z-10" role="status" aria-live="polite" aria-label="Configurando tu cuenta">
          <div className="relative w-24 h-24 mx-auto mb-8" aria-hidden="true">
            <div className="absolute inset-0 border-4 border-slate-800 rounded-full" />
            <div className="absolute inset-0 border-4 border-t-cyan-500 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin" />
            <div className="absolute inset-4 bg-cyan-500/20 rounded-full blur-xl animate-pulse" />
          </div>
          <h2 className="text-2xl font-black text-white mb-2">Configurando HUD</h2>
          <p className="text-cyan-400 font-mono text-sm tracking-widest">
            CARGANDO PREFERENCIAS...
          </p>
          <span className="sr-only">Por favor espera mientras configuramos tu cuenta</span>
        </div>
      )}
    </div>
  );
};