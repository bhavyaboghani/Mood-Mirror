import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import LandingPage from './pages/LandingPage.jsx'
import JourneyPage from './pages/JourneyPage.jsx'
import MirrorPage from './pages/MirrorPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/"         element={<LandingPage />} />
          <Route path="/journey"  element={<JourneyPage />} />
          <Route path="/mirror"   element={<MirrorPage />} />
          <Route path="*"         element={<NotFoundPage />} />
        </Routes>
      </AnimatePresence>
    </BrowserRouter>
  )
}
