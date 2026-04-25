import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { UserPlus, Star, ChevronLeft, Search } from 'lucide-react';

const ContactSetup = () => {
  const navigate = useNavigate();
  const [contacts, setContacts] = useState([
    { id: 1, name: 'Mom', phone: '+1 234 567 8901', priority: true },
    { id: 2, name: 'Dad', phone: '+1 234 567 8902', priority: true },
  ]);

  const handleFinish = () => {
    navigate('/home');
  };

  return (
    <div className="h-screen w-full bg-black flex flex-col p-6 overflow-hidden">
      <div className="flex items-center justify-between mb-8 pt-6">
        <button onClick={() => navigate(-1)} className="p-2 bg-card rounded-full">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold">Emergency Contacts</h1>
        <div className="w-10"></div>
      </div>

      <div className="mb-8">
        <p className="text-gray-400 mb-6">
          Add the people you trust most. They will be alerted instantly during an emergency.
        </p>
        
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input
            type="text"
            placeholder="Search contacts"
            className="w-full bg-card border border-white/5 py-4 pl-12 pr-4 rounded-2xl focus:outline-none focus:border-emergency/50 transition-colors"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 pb-20">
        <div className="flex items-center justify-between mb-2 px-1">
          <h2 className="text-sm font-bold uppercase tracking-wider text-gray-500">Priority Contacts</h2>
          <Star size={14} className="text-yellow-500 fill-yellow-500" />
        </div>

        {contacts.map((contact) => (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            key={contact.id}
            className="bg-card p-4 rounded-2xl border border-white/5 flex items-center justify-between"
          >
            <div className="flex items-center">
              <div className="w-12 h-12 bg-emergency/20 rounded-full flex items-center justify-center text-emergency font-bold text-lg mr-4">
                {contact.name[0]}
              </div>
              <div>
                <h3 className="font-bold">{contact.name}</h3>
                <p className="text-gray-500 text-sm">{contact.phone}</p>
              </div>
            </div>
            <div className="p-2 bg-yellow-500/10 rounded-lg">
              <Star size={20} className="text-yellow-500 fill-yellow-500" />
            </div>
          </motion.div>
        ))}

        <button className="w-full py-4 border-2 border-dashed border-white/10 rounded-2xl flex items-center justify-center text-gray-400 hover:border-emergency/50 hover:text-emergency transition-all">
          <UserPlus size={20} className="mr-2" />
          <span>Add New Contact</span>
        </button>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black via-black to-transparent">
        <button
          onClick={handleFinish}
          className="w-full bg-emergency py-5 rounded-2xl font-bold text-lg shadow-lg shadow-emergency/20 active:scale-95 transition-transform"
        >
          Setup Finished
        </button>
      </div>
    </div>
  );
};

export default ContactSetup;
