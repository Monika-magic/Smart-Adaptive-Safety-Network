import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  ShieldCheck, 
  Mic, 
  Settings, 
  History as HistoryIcon, 
  AlertTriangle,
  Zap,
  Activity,
  UserCheck
} from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const [status, setStatus] = useState('SAFE');
  const [pulseScale, setPulseScale] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setPulseScale(s => s === 1 ? 1.05 : 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleSOS = () => {
    navigate('/sos-activated');
  };

  return (
    <div className="min-h-screen w-full bg-black flex flex-col p-6 pb-24 overflow-x-hidden">
      {/* Header */}
      <div className="flex items-center justify-between pt-4 mb-8">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-emergency/10 rounded-xl flex items-center justify-center border border-emergency/20">
            <ShieldCheck className="text-emergency" size={24} />
          </div>
          <div>
            <h1 className="text-lg font-bold">SASN</h1>
            <div className="flex items-center text-[10px] text-gray-500 uppercase tracking-widest font-bold">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1.5 animate-pulse"></span>
              Live Protection
            </div>
          </div>
        </div>
        <div className="flex space-x-2">
          <button onClick={() => navigate('/history')} className="p-3 bg-card rounded-2xl border border-white/5">
            <HistoryIcon size={20} />
          </button>
          <button className="p-3 bg-card rounded-2xl border border-white/5">
            <Settings size={20} />
          </button>
        </div>
      </div>

      {/* AI Banner */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-emergency/10 border border-emergency/30 p-4 rounded-2xl mb-8 flex items-center space-x-4"
      >
        <div className="w-10 h-10 bg-emergency rounded-full flex items-center justify-center flex-shrink-0">
          <Zap className="text-white fill-white" size={20} />
        </div>
        <div className="flex-1">
          <h3 className="text-sm font-bold text-emergency uppercase tracking-wider">AI Detected Risk</h3>
          <p className="text-xs text-white/80">Unusual heart rate and location detected. Monitoring closely.</p>
        </div>
      </motion.div>

      {/* Status Indicator */}
      <div className="flex flex-col items-center mb-12">
        <div className="px-4 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full flex items-center space-x-2 mb-4">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span className="text-xs font-bold text-green-500 uppercase tracking-widest">Status: Safe</span>
        </div>
      </div>

      {/* Main SOS Button */}
      <div className="flex-1 flex flex-col items-center justify-center relative py-8">
        {/* Decorative Rings */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.1, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute w-72 h-72 border border-emergency/30 rounded-full"
        />
        <motion.div 
          animate={{ scale: [1, 1.4, 1], opacity: [0.2, 0.05, 0.2] }}
          transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
          className="absolute w-80 h-80 border border-emergency/20 rounded-full"
        />

        <motion.button
          onClick={handleSOS}
          animate={{ scale: pulseScale }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="relative z-10 w-60 h-60 bg-emergency rounded-full flex flex-col items-center justify-center shadow-[0_0_50px_rgba(255,59,48,0.4)] active:scale-90 transition-transform"
        >
          <AlertTriangle size={64} className="text-white mb-2" />
          <span className="text-3xl font-black text-white tracking-tighter">SOS</span>
          <span className="text-[10px] text-white/70 font-bold uppercase tracking-widest mt-2">Tap to trigger</span>
        </motion.button>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4 mt-8">
        <button className="bg-card border border-white/5 p-5 rounded-3xl flex flex-col items-center justify-center space-y-3 group active:bg-white/5 transition-colors">
          <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500 group-active:scale-110 transition-transform">
            <Mic size={24} />
          </div>
          <div className="text-center">
            <div className="text-sm font-bold">Voice Trigger</div>
            <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Inactive</div>
          </div>
        </button>
        <button className="bg-card border border-white/5 p-5 rounded-3xl flex flex-col items-center justify-center space-y-3 group active:bg-white/5 transition-colors">
          <div className="w-12 h-12 bg-purple-500/10 rounded-2xl flex items-center justify-center text-purple-500 group-active:scale-110 transition-transform">
            <Activity size={24} />
          </div>
          <div className="text-center">
            <div className="text-sm font-bold">Auto Detection</div>
            <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Enabled</div>
          </div>
        </button>
      </div>

      {/* Footer Branding */}
      <div className="mt-12 flex items-center justify-center space-x-6 opacity-30 grayscale pointer-events-none">
        <div className="flex items-center space-x-1">
          <Zap size={12} />
          <span className="text-[10px] font-bold uppercase tracking-widest">n8n Automated</span>
        </div>
        <div className="flex items-center space-x-1">
          <Activity size={12} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Trae Powered</span>
        </div>
      </div>
    </div>
  );
};

export default Home;
