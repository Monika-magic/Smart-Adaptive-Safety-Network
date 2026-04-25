import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  X, 
  MapPin, 
  Mic, 
  Phone, 
  ShieldAlert,
  ChevronRight,
  MessageSquare
} from 'lucide-react';

const SOSActivated = () => {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(300); // 5 minutes
  const [isAudioRecording, setIsAudioRecording] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(c => (c > 0 ? c - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="h-screen w-full bg-black flex flex-col overflow-hidden relative">
      {/* Background Map Placeholder */}
      <div className="absolute inset-0 bg-zinc-900 overflow-hidden">
        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emergency/20 via-transparent to-transparent"></div>
        {/* Fake Map Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <motion.div 
            animate={{ scale: [1, 1.5, 1], opacity: [1, 0, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-24 h-24 bg-emergency/30 rounded-full"
          />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-emergency rounded-full border-2 border-white"></div>
        </div>
      </div>

      {/* Top Header */}
      <div className="relative z-10 p-6 pt-12 flex justify-between items-start">
        <div className="bg-emergency px-4 py-2 rounded-2xl flex items-center space-x-2 shadow-lg shadow-emergency/40 animate-bounce">
          <ShieldAlert size={20} className="text-white" />
          <span className="text-white font-black text-sm uppercase">Alert Active</span>
        </div>
        <button 
          onClick={() => navigate('/home')}
          className="bg-black/50 backdrop-blur-md p-3 rounded-2xl border border-white/10"
        >
          <X size={24} />
        </button>
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 flex-1 flex flex-col justify-end p-6 pb-12 space-y-4">
        {/* Live Status Card */}
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-card/90 backdrop-blur-xl border border-white/10 rounded-[32px] p-6 shadow-2xl"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-emergency rounded-2xl flex items-center justify-center">
                <MapPin className="text-white" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg">Location Shared</h3>
                <p className="text-xs text-gray-400">Police & Guardians notified</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-black text-emergency tabular-nums">
                {formatTime(countdown)}
              </div>
              <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Help arriving</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center space-x-3 p-3 bg-white/5 rounded-2xl border border-white/5">
              <div className="relative">
                <Mic size={18} className="text-emergency" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-emergency rounded-full animate-ping"></span>
              </div>
              <span className="text-sm font-medium">Recording audio...</span>
              <div className="flex-1 flex justify-end space-x-1">
                {[1,2,3,4,5].map(i => (
                  <motion.div 
                    key={i}
                    animate={{ height: [4, 12, 4] }}
                    transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                    className="w-1 bg-emergency rounded-full"
                  />
                ))}
              </div>
            </div>
            
            <div className="flex items-center space-x-3 p-3 bg-white/5 rounded-2xl border border-white/5">
              <MessageSquare size={18} className="text-blue-500" />
              <span className="text-sm font-medium italic text-gray-400">"Help! I'm at Central Park"</span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <button className="bg-white text-black py-4 rounded-2xl font-bold flex items-center justify-center space-x-2 active:scale-95 transition-transform">
              <Phone size={20} />
              <span>Call 911</span>
            </button>
            <button 
              onClick={() => navigate('/guardian-view')}
              className="bg-card border border-white/10 text-white py-4 rounded-2xl font-bold flex items-center justify-center space-x-2 active:scale-95 transition-transform"
            >
              <ChevronRight size={20} />
              <span>Trackers</span>
            </button>
          </div>
        </motion.div>

        {/* Cancellation Slider Hint */}
        <div className="text-center">
          <p className="text-xs text-gray-500 font-medium">Long press X to cancel false alert</p>
        </div>
      </div>
    </div>
  );
};

export default SOSActivated;
