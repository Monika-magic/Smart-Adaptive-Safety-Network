import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, 
  Calendar, 
  MapPin, 
  AlertTriangle,
  ChevronRight,
  TrendingUp,
  Activity,
  Zap
} from 'lucide-react';

const History = () => {
  const navigate = useNavigate();

  const alerts = [
    { id: 1, date: 'Apr 24, 2026', time: '11:20 PM', location: 'Central Park North', type: 'Manual SOS', status: 'Resolved' },
    { id: 2, date: 'Apr 18, 2026', time: '08:15 PM', location: '7th Avenue', type: 'Voice Trigger', status: 'False Alarm' },
    { id: 3, date: 'Mar 30, 2026', time: '10:05 PM', location: 'Brooklyn Bridge', type: 'Auto Detection', status: 'Resolved' },
  ];

  return (
    <div className="min-h-screen w-full bg-black flex flex-col p-6 overflow-x-hidden pb-12">
      {/* Header */}
      <div className="flex items-center justify-between pt-6 mb-8">
        <button onClick={() => navigate(-1)} className="p-3 bg-card rounded-2xl border border-white/5">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold">Safety Activity</h1>
        <div className="w-12"></div>
      </div>

      {/* Analytics Card */}
      <div className="bg-gradient-to-br from-emergency/20 to-purple-500/10 border border-white/10 rounded-[32px] p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-gray-300">Safety Insights</h3>
          <TrendingUp size={20} className="text-emergency" />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-black/40 backdrop-blur-md p-4 rounded-2xl border border-white/5">
            <div className="text-2xl font-black text-white">12</div>
            <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mt-1">Total Alerts</div>
          </div>
          <div className="bg-black/40 backdrop-blur-md p-4 rounded-2xl border border-white/5">
            <div className="text-2xl font-black text-white">156h</div>
            <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mt-1">Active Monitor</div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between px-2">
          <div className="flex items-center space-x-2">
            <Zap size={14} className="text-yellow-500" />
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">AI Assisted Analysis</span>
          </div>
          <div className="flex items-center space-x-2">
            <Activity size={14} className="text-blue-500" />
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">n8n Workflow</span>
          </div>
        </div>
      </div>

      {/* Activity List */}
      <div className="space-y-4 flex-1">
        <h2 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-2 px-1">Recent History</h2>
        
        {alerts.map((alert, i) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={alert.id}
            className="bg-card border border-white/5 p-5 rounded-3xl flex items-center justify-between group active:bg-white/5 transition-colors"
          >
            <div className="flex items-center space-x-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                alert.status === 'Resolved' ? 'bg-green-500/10 text-green-500' : 'bg-gray-500/10 text-gray-500'
              }`}>
                <AlertTriangle size={24} />
              </div>
              <div>
                <h3 className="font-bold text-sm">{alert.type}</h3>
                <div className="flex items-center text-[10px] text-gray-500 space-x-2 mt-1">
                  <div className="flex items-center">
                    <Calendar size={10} className="mr-1" />
                    {alert.date}
                  </div>
                  <div className="flex items-center">
                    <MapPin size={10} className="mr-1" />
                    {alert.location}
                  </div>
                </div>
              </div>
            </div>
            <ChevronRight size={20} className="text-gray-700 group-hover:text-gray-400 transition-colors" />
          </motion.div>
        ))}
      </div>

      <button className="w-full mt-8 py-4 bg-white/5 border border-white/5 rounded-2xl text-sm font-bold text-gray-400 hover:bg-white/10 transition-colors">
        Export Safety Report
      </button>
    </div>
  );
};

export default History;
