import React from 'react';

const testimonials = [
  {
    id: 1,
    name: "Mariana Costa",
    role: "Paciente de Paulista - PE",
    review: "Excelente atendimento! Tinha pavor de ir ao dentista, mas na Odonto Comfort fui tratada com muita paciência e não senti dor nenhuma. O ambiente é lindo e aconchegante.",
    stars: 5,
  },
  {
    id: 2,
    name: "Thiago Albuquerque",
    role: "Paciente de Paulista - PE",
    review: "Clínica impecável. Agendei tudo pelo WhatsApp de forma muito rápida e prática. O atendimento foi pontual e o doutor explicou cada etapa do procedimento. Nota 10!",
    stars: 5,
  },
  {
    id: 3,
    name: "Camila Silva",
    role: "Paciente de Paulista - PE",
    review: "Fiz clareamento e o resultado superou minhas expectativas. A equipe é super profissional, ambiente cheiroso e climatizado. Recomendo muito em Paulista!",
    stars: 5,
  },
];

export default function Authority() {
  return (
    <section id="autoridade" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Authority Header / Stats Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 text-center border-b border-rosegold/10 pb-16">
          <div className="space-y-2">
            <span className="text-4xl md:text-5xl font-bold text-marsala tracking-tight block">
              +1.500
            </span>
            <span className="font-sans text-xs md:text-sm font-semibold uppercase tracking-widest text-rosegold-dark">
              Sorrisos Transformados
            </span>
            <p className="font-sans text-xs text-gray-500 max-w-xs mx-auto">
              Pacientes em Paulista/PE que confiam no nosso atendimento humanizado.
            </p>
          </div>

          <div className="space-y-2 border-y md:border-y-0 md:border-x border-rosegold/15 py-8 md:py-0">
            <span className="text-4xl md:text-5xl font-bold text-marsala tracking-tight block flex items-center justify-center gap-1">
              4.9 <span className="text-yellow-500 text-3xl">★</span>
            </span>
            <span className="font-sans text-xs md:text-sm font-semibold uppercase tracking-widest text-rosegold-dark">
              Avaliação no Google
            </span>
            <p className="font-sans text-xs text-gray-500 max-w-xs mx-auto">
              Avaliação máxima baseada no feedback de quem já conhece o consultório.
            </p>
          </div>

          <div className="space-y-2">
            <span className="text-4xl md:text-5xl font-bold text-marsala tracking-tight block">
              100%
            </span>
            <span className="font-sans text-xs md:text-sm font-semibold uppercase tracking-widest text-rosegold-dark">
              Foco no seu Conforto
            </span>
            <p className="font-sans text-xs text-gray-500 max-w-xs mx-auto">
              Infraestrutura pensada para combater a ansiedade e o medo de ir ao dentista.
            </p>
          </div>
        </div>

        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-rosegold-dark">
            Depoimentos de quem aprovou
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-marsala">
            O que dizem os nossos pacientes
          </h2>
          <div className="w-16 h-1 bg-rosegold mx-auto rounded-full" />
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test) => (
            <div 
              key={test.id} 
              className="bg-offwhite rounded-2xl p-8 border border-rosegold/10 shadow-sm flex flex-col justify-between text-left hover:shadow-md transition-shadow duration-300 relative"
            >
              {/* Star Rating */}
              <div className="flex gap-0.5 text-yellow-500 mb-4">
                {Array.from({ length: test.stars }).map((_, i) => (
                  <span key={i} className="text-lg">★</span>
                ))}
              </div>

              {/* Review Text */}
              <p className="font-sans text-sm text-gray-600 italic leading-relaxed mb-6 flex-grow">
                "{test.review}"
              </p>

              {/* User details */}
              <div className="flex items-center gap-3 pt-4 border-t border-rosegold/10">
                {/* Verified Pill icon */}
                <div className="w-10 h-10 rounded-full bg-marsala/5 flex items-center justify-center text-marsala text-sm font-bold shadow-inner">
                  {test.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-sans text-sm font-bold text-marsala leading-tight">
                    {test.name}
                  </h4>
                  <span className="text-[10px] uppercase font-semibold tracking-wider text-rosegold-dark flex items-center gap-1">
                    {/* Google verified checkmark svg */}
                    <svg className="w-3.5 h-3.5 text-green-600 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                    {test.role}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
