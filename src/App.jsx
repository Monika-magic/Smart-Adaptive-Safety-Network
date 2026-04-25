import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import SplashScreen from './pages/SplashScreen'
import Onboarding from './pages/Onboarding'
import Login from './pages/Login'
import ContactSetup from './pages/ContactSetup'
import Home from './pages/Home'
import SOSActivated from './pages/SOSActivated'
import GuardianView from './pages/GuardianView'
import History from './pages/History'

function App() {
  return (
    <div className="max-w-[430px] mx-auto min-h-screen shadow-2xl bg-black overflow-hidden relative">
      <Routes>
        <Route path="/" element={<SplashScreen />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/login" element={<Login />} />
        <Route path="/contact-setup" element={<ContactSetup />} />
        <Route path="/home" element={<Home />} />
        <Route path="/sos-activated" element={<SOSActivated />} />
        <Route path="/guardian-view" element={<GuardianView />} />
        <Route path="/history" element={<History />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

export default App
