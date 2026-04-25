import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, 
  MapPin, 
  Navigation, 
  Clock, 
  Phone,
  AlertCircle,
  Share2
} from 'lucide-react';

const GuardianView = () => {
  const navigate = useNavigate();

  const events = [
    { time: '10:45 PM', text: 'SOS Triggered (Voice)', type: 'danger' },
    { time: '10:46 PM', text: 'Audio recording started', type: 'info' },
    { time: '10:47 PM', text: 'Movement detected: 5mph East', type: 'info' },
    { time: '10:48 PM', text: 'Nearby police unit notified', type: 'success' },
  ];

  return (
    <div className="h-screen w-full bg-black flex flex-col overflow-hidden">
      {/* Top Header */}
      <div className="p-6 pt-12 flex items-center justify-between bg-black/80 backdrop-blur-md border-b border-white/5 relative z-20">
        <div className="flex items-center space-x-4">
          <button onClick={() => navigate(-1)} className="p-2 bg-card rounded-full border border-white/5">
            <ChevronLeft size={24} />
          </button>
          <div>
            <h1 className="text-lg font-bold">Sarah's Status</h1>
            <div className="flex items-center text-[10px] text-emergency uppercase font-bold tracking-widest">
              <span className="w-1.5 h-1.5 bg-emergency rounded-full mr-1.5 animate-pulse"></span>
              In Danger
            </div>
          </div>
        </div>
        <button className="p-2 bg-card rounded-full border border-white/5 text-gray-400">
          <Share2 size={20} />
        </button>
      </div>

      {/* Map Section */}
      <div className="flex-1 bg-zinc-900 relative">
        {/* Fake Map UI */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/3 left-1/4 w-32 h-2 bg-white/5 rotate-45"></div>
          <div className="absolute top-1/2 left-1/2 w-48 h-2 bg-white/5 -rotate-12"></div>
          <div className="absolute top-1/4 right-1/4 w-2 h-64 bg-white/5"></div>
        </div>

        {/* User Marker */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <motion.div 
            animate={{ scale: [1, 1.8, 1], opacity: [1, 0, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-16 h-16 bg-emergency/20 rounded-full flex items-center justify-center"
          />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-8 h-8 bg-emergency rounded-full border-4 border-black flex items-center justify-center shadow-lg">
              <MapPin size={14} className="text-white" />
            </div>
          </div>
        </div>

        {/* Quick Map Controls */}
        <div className="absolute right-4 bottom-4 space-y-2">
          <button className="w-12 h-12 bg-card/90 backdrop-blur-md rounded-2xl border border-white/10 flex items-center justify-center text-white">
            <Navigation size={20} />
          </button>
        </div>
      </div>

      {/* Timeline & Details */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="bg-card rounded-t-[40px] p-6 pb-12 border-t border-white/10 relative z-20"
      >
        <div className="w-12 h-1.5 bg-white/10 rounded-full mx-auto mb-8"></div>
        
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-gray-400">
              <Clock size={24} />
            </div>
            <div>
              <h3 className="font-bold">Last Updated</h3>
              <p className="text-sm text-gray-500">Just now • 120m accuracy</p>
            </div>
          </div>
          <button className="w-14 h-14 bg-blue-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20 active:scale-90 transition-transform">
            <Phone size={24} />
          </button>
        </div>

        <div className="space-y-6">
          <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500">Timeline of Events</h4>
          <div className="space-y-4">
            {events.map((event, i) => (
              <div key={i} className="flex space-x-4">
                <div className="flex flex-col items-center">
                  <div className={`w-2 h-2 rounded-full mt-1.5 ${
                    event.type === 'danger' ? 'bg-emergency' : 
                    event.type === 'success' ? 'bg-green-500' : 'bg-blue-500'
                  }`}></div>
                  {i !== events.length - 1 && <div className="w-0.5 flex-1 bg-white/5 my-1"></div>}
                </div>
                <div className="flex-1 pb-4">
                  <div className="flex justify-between items-start">
                    <p className={`text-sm font-medium ${event.type === 'danger' ? 'text-emergency' : 'text-gray-200'}`}>
                      {event.text}
                    </p>
                    <span className="text-[10px] text-gray-500 font-bold">{event.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default GuardianView;
