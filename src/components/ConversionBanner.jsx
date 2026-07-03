import React from 'react';

export default function ConversionBanner() {
  return (
    <section className="py-20 bg-marsala text-white relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-rosegold/10 rounded-full blur-[80px] -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-marsala-light/20 rounded-full blur-[100px] -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
        <span className="text-xs uppercase tracking-[0.25em] font-semibold text-rosegold-light block">
          Agendamento Instantâneo
        </span>
        
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-tight max-w-3xl mx-auto">
          Pronto para sorrir com mais segurança e recuperar sua autoestima?
        </h2>
        
        <p className="font-sans text-gray-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
          Clique no botão abaixo para iniciar uma conversa no WhatsApp com a nossa equipe. 
          Escolha o melhor período e agende sua avaliação sem complicações.
        </p>

        <div className="pt-4 flex flex-col items-center space-y-4">
          <a
            href="https://wa.me/5581988788218?text=Olá!%20Gostaria%20de%20agendar%20uma%20avaliação%20na%20Odonto%20Comfort."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3.5 px-10 py-5 rounded-2xl bg-white hover:bg-rosegold-light text-marsala hover:text-white font-bold text-lg shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 group cursor-pointer"
          >
            {/* WhatsApp Logo SVG (Green fill or brand fill) */}
            <svg 
              className="w-6 h-6 fill-[#25D366] group-hover:fill-white transition-colors duration-300" 
              viewBox="0 0 24 24"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Quero Agendar Avaliação no WhatsApp
          </a>

          <p className="text-xs text-rosegold-light font-medium">
            Agendamento 100% gratuito e sem custos adicionais.
          </p>
        </div>
      </div>
    </section>
  );
}
