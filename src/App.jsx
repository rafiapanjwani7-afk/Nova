import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { Experiments } from './components/sections/Experiments';
import { About } from './components/sections/About';
import { Process } from './components/sections/Process';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/layout/Footer';

export function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <div className="min-h-screen flex flex-col selection:bg-[#A78BFA] selection:text-[#080710]">
          <Navbar/>
          <main className="flex-grow">
            <Hero/>
            <Experiments/>
            <About/>
            <Process/>
            <Contact/>
          </main>
          <Footer/>
        </div>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;