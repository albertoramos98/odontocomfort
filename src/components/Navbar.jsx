import React from 'react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-offwhite/80 backdrop-blur-md border-b border-rosegold/10 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Left Side: Logo and Clinic Name */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 overflow-hidden rounded-full border border-rosegold/30 shadow-inner group-hover:border-marsala transition-all duration-300">
              <img 
                src="./656075660_17905000107386010_9076707555359276597_n.jpg" 
                alt="Logo Odonto Comfort" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg md:text-xl font-bold text-marsala tracking-wide leading-tight group-hover:text-marsala-light transition-colors duration-300">
                ODONTO COMFORT
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-rosegold-dark">
                Consultório Odontológico
              </span>
            </div>
          </a>

          {/* Right Side: CTA Button */}
          <div>
            <a 
              href="#agendamento" 
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-marsala hover:bg-marsala-light text-white font-medium text-sm tracking-wide shadow-md shadow-marsala/10 hover:shadow-lg hover:shadow-marsala/20 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 cursor-pointer"
            >
              Agendar Consulta
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
