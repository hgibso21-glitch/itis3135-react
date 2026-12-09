import { useEffect } from 'react'
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import SiteFooter from './components/SiteFooter.jsx'
import SiteHeader from './components/SiteHeader.jsx'
import AboutPage from './pages/AboutPage.jsx'
import ContractPage from './pages/ContractPage.jsx'
import HomePage from './pages/HomePage.jsx'
import IntroductionPage from './pages/IntroductionPage.jsx'

const pageTitles = {
  '/': 'Home',
  '/introduction': 'Haylee Gibson | Introduction',
  '/contract': 'Contract',
  '/about': 'About',
}

function CourseSite() {
  const { pathname } = useLocation()

  useEffect(() => {
    document.title = `Haylee Gibson's Hopeful Goldfish | ITIS3135 | ${pageTitles[pathname] ?? 'Home'}`
  }, [pathname])

  return (
    <>
      <SiteHeader />
      <hr />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/introduction" element={<IntroductionPage />} />
        <Route path="/contract" element={<ContractPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <hr />
      <SiteFooter />
    </>
  )
}

function App() {
  return (
    <HashRouter>
      <CourseSite />
    </HashRouter>
  )
}

export default App
