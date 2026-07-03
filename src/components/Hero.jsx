import React, { useState } from 'react';

const tips = [
  "Olá! Sou a fadinha da Odonto Comfort. Que tal darmos um brilho no seu sorriso hoje? ✨",
  "Dica da Fadinha: Troque sua escova de dentes a cada 3 meses para garantir uma limpeza perfeita! 🪥",
  "O Clareamento Dental na Odonto Comfort é seguro e protege o esmalte dos seus dentes. 💎",
  "A prevenção é o melhor tratamento! Faça sua profilaxia (limpeza) a cada 6 meses. 🤍",
  "Tem alguma dúvida ou quer agendar uma consulta? Vamos bater um papo no WhatsApp! 💬"
];

export default function Hero() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [sparkles, setSparkles] = useState([]);
  const [currentTipIndex, setCurrentTipIndex] = useState(0);
  const [showBubble, setShowBubble] = useState(false);

  const handleMascotClick = (e) => {
    if (isSpinning) return;
    setIsSpinning(true);

    // Cycle tips and display bubble
    setCurrentTipIndex((prev) => (prev + 1) % tips.length);
    setShowBubble(true);

    // Create magic sparkles centered around the wand position in Hero
    const newSparkles = Array.from({ length: 12 }).map((_, i) => {
      const angle = (i * 360) / 12 + Math.random() * 15;
      const distance = 50 + Math.random() * 60;
      const x = Math.cos((angle * Math.PI) / 180) * distance;
      const y = Math.sin((angle * Math.PI) / 180) * distance - 20;
      return {
        id: Date.now() + i,
        x,
        y,
        size: 14 + Math.random() * 14,
        delay: Math.random() * 0.1,
      };
    });

    setSparkles((prev) => [...prev, ...newSparkles]);

    // End spin animation after execution
    setTimeout(() => {
      setIsSpinning(false);
    }, 700);

    // Clean up sparkles
    setTimeout(() => {
      setSparkles((prev) => prev.filter((s) => !newSparkles.find((ns) => ns.id === s.id)));
    }, 1000);
  };

  return (
    <section className="relative min-h-[90vh] pt-36 pb-20 flex items-center bg-gradient-to-b from-offwhite via-offwhite to-white overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rosegold/5 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-marsala/5 rounded-full blur-[80px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content (Left Side) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6 md:space-y-8 z-10 pr-0 lg:pr-8">
            
            {/* Trust Social Proof Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-rosegold/20 shadow-sm shadow-marsala/5">
              <span className="flex items-center text-yellow-500 text-sm">★★★★★</span>
              <span className="text-marsala text-xs md:text-sm font-semibold tracking-wide">
                <strong>4.9/5 no Google</strong> (+1.500 pacientes satisfeitos em Paulista - PE)
              </span>
            </div>

            {/* Main Conversion Title (H1) */}
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-marsala leading-[1.1] tracking-tight">
              O sorriso que você sempre quis com o{' '}
              <span className="text-gradient">conforto e segurança</span> que você merece.
            </h1>

            {/* CRO Optimized Subtitle */}
            <p className="text-base md:text-lg text-gray-600 font-sans max-w-xl leading-relaxed">
              Descubra um novo conceito de clínica odontológica em <strong>Paulista - PE</strong>. 
              Combinamos tecnologia moderna, profissionais atenciosos e um ambiente acolhedor 
              para que você tenha uma experiência tranquila e sem dor.
            </p>

            {/* Dominant Call to Action (CTA) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto pt-2">
              <a
                href="https://wa.me/5581988788218?text=Olá!%20Gostaria%20de%20agendar%20uma%20avaliação%20na%20Odonto%20Comfort."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3.5 px-8 py-4.5 rounded-2xl bg-marsala hover:bg-marsala-light text-white font-bold text-lg shadow-xl shadow-marsala/20 hover:shadow-2xl hover:shadow-marsala/35 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 group cursor-pointer animate-pulse"
                style={{ animationDuration: '3s' }}
              >
                {/* Official WhatsApp Icon */}
                <svg 
                  className="w-6 h-6 fill-current transition-transform duration-300 group-hover:scale-110" 
                  viewBox="0 0 24 24"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Agendar Avaliação pelo WhatsApp
              </a>
              
              <a
                href="#agendamento"
                className="inline-flex items-center justify-center px-8 py-4.5 rounded-2xl border-2 border-rosegold/30 hover:border-marsala text-marsala font-semibold text-base hover:bg-rosegold/5 transition-all duration-300 cursor-pointer"
              >
                Preencher Formulário
              </a>
            </div>
            
            <p className="text-xs text-gray-500 font-medium">
              ⚡ Resposta em menos de 5 minutos durante o horário comercial.
            </p>
          </div>

          {/* Mascot Illustration (Right Side) */}
          <div className="lg:col-span-5 relative flex justify-center items-center p-0 m-0">
            {/* Glow/Blur effect background */}
            <div className="absolute w-52 h-56 sm:w-64 sm:h-64 rounded-full bg-rosegold/25 blur-3xl opacity-55 -z-10 animate-pulse" style={{ animationDuration: '6s' }} />
            <div className="absolute w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-marsala/10 blur-2xl opacity-35 -z-10" />

            {/* Interactive Speech Bubble */}
            {showBubble && (
              <div className="absolute bottom-full mb-4 left-1/2 -translate-x-1/2 w-64 sm:w-72 bg-white border border-rosegold/20 shadow-xl rounded-2xl p-4 text-left pointer-events-auto animate-fade-in z-50">
                {/* Close button */}
                <button 
                  onClick={() => setShowBubble(false)} 
                  className="absolute top-2 right-2 text-gray-400 hover:text-marsala text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full hover:bg-rosegold/10 transition-colors"
                >
                  ✕
                </button>
                
                <p className="font-sans text-xs text-gray-700 pr-3 leading-relaxed mb-3">
                  {tips[currentTipIndex]}
                </p>

                <div className="flex flex-col gap-1.5">
                  <a 
                    href="https://wa.me/5581988788218?text=Olá!%20Falei%20com%20a%20fadinha%20e%20gostaria%20de%20agendar%20um%20atendimento."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-center bg-marsala hover:bg-marsala-light text-white text-[11px] font-bold py-1.5 px-3 rounded-lg transition-colors duration-200"
                  >
                    Chamar no WhatsApp 💬
                  </a>
                  <a 
                    href="#agendamento"
                    onClick={() => setShowBubble(false)}
                    className="text-center border border-rosegold/30 hover:border-marsala text-marsala text-[11px] font-bold py-1.5 px-3 rounded-lg transition-colors duration-200"
                  >
                    Formulário de Agendamento 📅
                  </a>
                </div>

                {/* Speech Bubble Tail */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rotate-45 w-3 h-3 bg-white border-r border-b border-rosegold/20" />
              </div>
            )}

            {/* Sparkles Layer */}
            {sparkles.map((s) => (
              <span
                key={s.id}
                className="absolute text-yellow-400 font-bold select-none pointer-events-none z-50 animate-sparkle"
                style={{
                  left: '25%', 
                  top: '45%',
                  fontSize: `${s.size}px`,
                  '--tw-sparkle-x': `${s.x}px`,
                  '--tw-sparkle-y': `${s.y}px`,
                  animationDelay: `${s.delay}s`,
                }}
              >
                ✦
              </span>
            ))}

            {/* Mascot Image wrapper */}
            <div 
              onClick={handleMascotClick}
              className={`relative w-40 sm:w-48 md:w-52 lg:w-56 cursor-pointer select-none group transition-all duration-300 p-0 m-0 ${
                isSpinning ? 'animate-spin-once' : 'hover:scale-105 hover:rotate-1'
              }`}
              title="Clique em mim! ✨"
            >
              <img
                src="./image_c0ca3d.png"
                alt="Fada Mascote Odonto Comfort"
                className="w-full h-auto drop-shadow-[0_12px_24px_rgba(91,33,60,0.15)] group-hover:drop-shadow-[0_18px_32px_rgba(179,127,115,0.22)] object-contain select-none pointer-events-none"
              />
              
              {/* Click instruction tooltip */}
              <div className="absolute -top-4 right-6 bg-white border border-rosegold/20 shadow-md rounded-xl px-3 py-1.5 text-xs text-marsala font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
                Clique em mim! ✨
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
