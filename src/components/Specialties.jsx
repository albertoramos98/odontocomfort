import React from 'react';

const specialties = [
  {
    id: 'clareamento',
    title: 'Clareamento Dental',
    icon: './icone-clareamento.png',
    description: 'Recupere a luminosidade natural do seu sorriso com procedimentos modernos, seguros e adaptados às suas necessidades.',
  },
  {
    id: 'ortodontia',
    title: 'Ortodontia',
    icon: './icone-ortodontia.png',
    description: 'Alinhamento dos dentes com aparelhos modernos, convencionais e estéticos (alinhadores invisíveis) para todas as idades.',
  },
  {
    id: 'infantil',
    title: 'Atend. Infantil',
    icon: './icone-infantil.png',
    description: 'Odontopediatria humanizada com atendimento lúdico e acolhedor, transformando a consulta das crianças em diversão.',
  },
  {
    id: 'endodontia',
    title: 'Endodontia',
    icon: './icone-endodontia.png',
    description: 'Tratamentos de canal precisos, eficientes e sem dor com o auxílio de tecnologia de ponta para preservar sua saúde bucal.',
  },
];

export default function Specialties() {
  return (
    <section id="especialidades" className="py-24 bg-gradient-to-b from-white to-offwhite relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-rosegold-dark">
            O que fazemos por você
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-marsala">
            Nossas Especialidades
          </h2>
          <div className="w-16 h-1 bg-rosegold mx-auto rounded-full" />
          <p className="font-sans text-gray-600 text-sm sm:text-base leading-relaxed">
            Oferecemos uma linha completa de tratamentos focados no seu bem-estar, combinando 
            precisão clínica com o acolhimento que faz você se sentir em casa.
          </p>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {specialties.map((spec) => (
            <div 
              key={spec.id} 
              className="bg-white rounded-2xl p-8 border border-rosegold/10 shadow-sm hover:shadow-xl hover:shadow-marsala/5 hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center group"
            >
              {/* Icon Container */}
              <div className="relative w-28 h-28 mb-6 flex items-center justify-center rounded-full bg-rosegold/5 group-hover:bg-marsala/5 transition-colors duration-300">
                <img 
                  src={spec.icon} 
                  alt={`Ícone de ${spec.title}`} 
                  className="w-20 h-20 object-contain drop-shadow-sm group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Specialty Title */}
              <h3 className="font-serif text-lg sm:text-xl font-bold text-marsala mb-3 group-hover:text-marsala-light transition-colors duration-300">
                {spec.title}
              </h3>

              {/* Description */}
              <p className="font-sans text-gray-500 text-sm leading-relaxed">
                {spec.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
