import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Shield, Zap, Bell, ChevronRight } from 'lucide-react';

const onboardingData = [
  {
    title: "Instant SOS",
    description: "Trigger emergency help with a single tap or voice command when you're in danger.",
    icon: <Zap className="text-emergency" size={48} />,
  },
  {
    title: "Real-time Tracking",
    description: "Your live location is shared with emergency contacts and nearby safety hubs instantly.",
    icon: <Shield className="text-emergency" size={48} />,
  },
  {
    title: "Automatic Alerts",
    description: "AI-powered detection triggers alerts even if you can't reach your phone.",
    icon: <Bell className="text-emergency" size={48} />,
  }
];

const Onboarding = () => {
  const [step, setStep] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    if (step < onboardingData.length - 1) {
      setStep(step + 1);
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="h-screen w-full bg-black flex flex-col p-8 overflow-hidden">
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -100, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="flex flex-col items-center"
          >
            <div className="mb-10 p-8 bg-card rounded-full border border-white/5 relative">
              <div className="absolute inset-0 bg-emergency/10 rounded-full blur-xl"></div>
              {onboardingData[step].icon}
            </div>
            <h2 className="text-3xl font-bold mb-4">{onboardingData[step].title}</h2>
            <p className="text-gray-400 text-lg max-w-xs">
              {onboardingData[step].description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-auto space-y-8 pb-8">
        <div className="flex justify-center space-x-2">
          {onboardingData.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === step ? 'w-8 bg-emergency' : 'w-2 bg-white/20'
              }`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="w-full bg-emergency py-5 rounded-2xl font-bold text-lg flex items-center justify-center group active:scale-95 transition-transform"
        >
          {step === onboardingData.length - 1 ? "Get Started" : "Continue"}
          <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default Onboarding;
