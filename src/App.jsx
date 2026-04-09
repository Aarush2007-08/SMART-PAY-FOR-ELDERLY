import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import VoiceAssistant from './pages/VoiceAssistant'
import BillPayment from './pages/BillPayment'
import Success from './pages/Success'
import History from './pages/History'
import Security from './pages/Security'
import Profile from './pages/Profile'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="assistant" element={<VoiceAssistant />} />
          <Route path="pay-bills" element={<BillPayment />} />
          <Route path="success" element={<Success />} />
          <Route path="history" element={<History />} />
          <Route path="security" element={<Security />} />
          <Route path="profile" element={<Profile />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
