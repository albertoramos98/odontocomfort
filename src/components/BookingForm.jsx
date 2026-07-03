import React, { useState } from 'react';

export default function BookingForm() {
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    especialidade: '',
    periodo: '',
    mensagem: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for the field being typed
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.nome.trim()) newErrors.nome = 'Por favor, insira seu nome completo.';
    
    // Telefone validation (basic check for numbers)
    const phoneDigits = formData.telefone.replace(/\D/g, '');
    if (!formData.telefone.trim()) {
      newErrors.telefone = 'Por favor, insira seu WhatsApp ou telefone.';
    } else if (phoneDigits.length < 10) {
      newErrors.telefone = 'Por favor, insira um número válido (ex: 81 99999-9999).';
    }

    if (!formData.especialidade) newErrors.especialidade = 'Selecione uma especialidade.';
    if (!formData.periodo) newErrors.periodo = 'Selecione um período preferencial.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      // Simulate API request/Supabase lead capture
      await new Promise((resolve) => setTimeout(resolve, 1500));

      /* 
        ========================================================================
        SUPABASE INTEGRATION BOILERPLATE (FUTURE BACKEND)
        ========================================================================
        To connect to Supabase:
        
        1. Install supabase client: npm install @supabase/supabase-js
        2. Create a supabase client script (e.g. src/supabaseClient.js):
           import { createClient } from '@supabase/supabase-js'
           export const supabase = createClient('YOUR_SUPABASE_URL', 'YOUR_SUPABASE_ANON_KEY')
        
        3. Replace the timeout code above with:
           const { data, error } = await supabase
             .from('agendamentos_leads')
             .insert([
               {
                 nome: formData.nome,
                 telefone: formData.telefone,
                 especialidade: formData.especialidade,
                 periodo: formData.periodo,
                 mensagem: formData.mensagem,
                 created_at: new Date()
               }
             ]);
           if (error) throw error;
        ========================================================================
      */

      // Save lead details to localStorage as a local fallback
      const existingLeads = JSON.parse(localStorage.getItem('leads') || '[]');
      existingLeads.push({ ...formData, id: Date.now(), date: new Date().toISOString() });
      localStorage.setItem('leads', JSON.stringify(existingLeads));

      setSubmitSuccess(true);
      setFormData({
        nome: '',
        telefone: '',
        especialidade: '',
        periodo: '',
        mensagem: '',
      });
    } catch (err) {
      console.error("Erro ao registrar agendamento:", err);
      alert("Houve um problema ao enviar seu agendamento. Por favor, tente novamente ou fale pelo WhatsApp!");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="agendamento" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-rosegold/5 rounded-full blur-[100px] -translate-y-1/2 -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-rosegold-dark">
            Agendamento Prático
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-marsala">
            Agende uma Avaliação
          </h2>
          <div className="w-16 h-1 bg-rosegold mx-auto rounded-full" />
          <p className="font-sans text-gray-600 text-sm sm:text-base leading-relaxed">
            Preencha o formulário abaixo em menos de 1 minuto. Nossa equipe entrará em 
            contato via WhatsApp para confirmar o melhor horário para você.
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-offwhite rounded-3xl p-6 sm:p-10 lg:p-12 border border-rosegold/10 shadow-lg shadow-rosegold/5 max-w-3xl mx-auto relative">
          
          {submitSuccess ? (
            <div className="text-center py-10 space-y-6 animate-fade-in">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-inner text-4xl">
                ✓
              </div>
              <h3 className="font-serif text-2xl font-bold text-marsala">
                Agendamento Recebido com Sucesso!
              </h3>
              <p className="font-sans text-gray-600 max-w-md mx-auto text-sm sm:text-base">
                Obrigado pelo contato! Nossa equipe já foi notificada e em breve enviará 
                uma mensagem no seu WhatsApp para confirmar o seu horário. 🤍
              </p>
              <button
                onClick={() => setSubmitSuccess(false)}
                className="inline-flex items-center px-6 py-2.5 rounded-full bg-marsala hover:bg-marsala-light text-white text-sm font-semibold transition-all duration-300 shadow-md cursor-pointer"
              >
                Enviar Novo Agendamento
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Field: Name */}
              <div className="flex flex-col text-left">
                <label htmlFor="nome" className="text-xs font-semibold text-marsala uppercase tracking-wider mb-2">
                  Nome Completo
                </label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  value={formData.nome}
                  onChange={handleChange}
                  placeholder="Ex: Maria Oliveira Silva"
                  className={`w-full px-4 py-3 rounded-xl bg-white border ${
                    errors.nome ? 'border-red-400 focus:ring-red-200' : 'border-rosegold/20 focus:ring-rosegold/20'
                  } focus:border-marsala focus:outline-none focus:ring-4 transition-all duration-300 text-sm sm:text-base`}
                />
                {errors.nome && <span className="text-red-500 text-xs mt-1.5 font-medium">{errors.nome}</span>}
              </div>

              {/* Grid block: Phone & Specialty */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Field: Phone/WhatsApp */}
                <div className="flex flex-col text-left">
                  <label htmlFor="telefone" className="text-xs font-semibold text-marsala uppercase tracking-wider mb-2">
                    WhatsApp / Telefone
                  </label>
                  <input
                    type="tel"
                    id="telefone"
                    name="telefone"
                    value={formData.telefone}
                    onChange={handleChange}
                    placeholder="Ex: (81) 98888-8888"
                    className={`w-full px-4 py-3 rounded-xl bg-white border ${
                      errors.telefone ? 'border-red-400 focus:ring-red-200' : 'border-rosegold/20 focus:ring-rosegold/20'
                    } focus:border-marsala focus:outline-none focus:ring-4 transition-all duration-300 text-sm sm:text-base`}
                  />
                  {errors.telefone && <span className="text-red-500 text-xs mt-1.5 font-medium">{errors.telefone}</span>}
                </div>

                {/* Field: Specialty */}
                <div className="flex flex-col text-left">
                  <label htmlFor="especialidade" className="text-xs font-semibold text-marsala uppercase tracking-wider mb-2">
                    Especialidade Desejada
                  </label>
                  <select
                    id="especialidade"
                    name="especialidade"
                    value={formData.especialidade}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-white border ${
                      errors.especialidade ? 'border-red-400 focus:ring-red-200' : 'border-rosegold/20 focus:ring-rosegold/20'
                    } focus:border-marsala focus:outline-none focus:ring-4 transition-all duration-300 text-sm sm:text-base appearance-none`}
                  >
                    <option value="">Selecione...</option>
                    <option value="Clareamento Dental">Clareamento Dental</option>
                    <option value="Ortodontia">Ortodontia</option>
                    <option value="Atendimento Infantil">Atendimento Infantil (Odontopediatria)</option>
                    <option value="Endodontia">Endodontia (Canal)</option>
                    <option value="Outra Consulta">Outra Consulta Geral</option>
                  </select>
                  {errors.especialidade && <span className="text-red-500 text-xs mt-1.5 font-medium">{errors.especialidade}</span>}
                </div>

              </div>

              {/* Field: Preferred Period */}
              <div className="flex flex-col text-left">
                <span className="text-xs font-semibold text-marsala uppercase tracking-wider mb-3">
                  Período Preferencial para Atendimento
                </span>
                <div className="grid grid-cols-3 gap-4">
                  {['Manhã', 'Tarde', 'Noite'].map((p) => (
                    <label 
                      key={p} 
                      className={`flex items-center justify-center p-3 rounded-xl border text-sm font-medium cursor-pointer transition-all duration-300 select-none ${
                        formData.periodo === p 
                          ? 'bg-marsala border-marsala text-white shadow-md shadow-marsala/15 scale-[1.02]' 
                          : 'bg-white border-rosegold/20 text-gray-700 hover:border-marsala/50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="periodo"
                        value={p}
                        checked={formData.periodo === p}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      {p}
                    </label>
                  ))}
                </div>
                {errors.periodo && <span className="text-red-500 text-xs mt-2 font-medium">{errors.periodo}</span>}
              </div>

              {/* Field: Message */}
              <div className="flex flex-col text-left">
                <label htmlFor="mensagem" className="text-xs font-semibold text-marsala uppercase tracking-wider mb-2">
                  Mensagem ou Dúvida (Opcional)
                </label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  rows="3"
                  value={formData.mensagem}
                  onChange={handleChange}
                  placeholder="Escreva aqui se tiver alguma observação, sintoma ou dúvida..."
                  className="w-full px-4 py-3 rounded-xl bg-white border border-rosegold/20 focus:border-marsala focus:ring-4 focus:ring-rosegold/20 focus:outline-none transition-all duration-300 text-sm sm:text-base resize-none"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-4 rounded-xl text-white font-bold text-base shadow-md transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                    isSubmitting 
                      ? 'bg-marsala-light/75 cursor-not-allowed' 
                      : 'bg-marsala hover:bg-marsala-light shadow-marsala/15 hover:shadow-lg hover:shadow-marsala/25 hover:-translate-y-0.5 active:translate-y-0'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      {/* Spinner */}
                      <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Enviando Solicitação...
                    </>
                  ) : (
                    'Solicitar Agendamento Prático'
                  )}
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </section>
  );
}
