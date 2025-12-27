
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Support } from './pages/Support';
import { News } from './pages/News';
import { Language } from './types';

const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};

const AnimatedRoutes: React.FC<{ language: Language }> = ({ language }) => {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><Home language={language} /></PageWrapper>} />
        <Route path="/support" element={<PageWrapper><Support language={language} /></PageWrapper>} />
        <Route path="/news" element={<PageWrapper><News language={language} /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>(Language.EN);

  return (
    <Router>
      <ScrollToTop />
      <div className={`min-h-screen flex flex-col transition-all duration-300 ${language === Language.AR ? 'rtl font-body' : ''}`}>
        <Navbar language={language} setLanguage={setLanguage} />
        
        <main className="flex-grow">
          <AnimatedRoutes language={language} />
        </main>

        <Footer language={language} />
      </div>
    </Router>
  );
};

export default App;
