import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); 

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');

    // Simulamos envío al servidor (2 segundos)
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' }); 
      setTimeout(() => setStatus('idle'), 3000);
    }, 2000);
  };

  return (
    <section id="contacto" className="py-20 bg-white dark:bg-black transition-colors duration-300">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Hablemos de Seguridad</h2>
          <p className="text-gray-600 dark:text-gray-400">Déjanos tus datos y un ingeniero te contactará en breve.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 bg-gray-50 dark:bg-white/5 p-8 rounded-2xl border border-gray-100 dark:border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Nombre</label>
              <input 
                required
                type="text" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-3 rounded-lg bg-white dark:bg-black border border-gray-200 dark:border-white/20 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary outline-none transition-all"
                placeholder="Tu nombre"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email</label>
              <input 
                required
                type="email" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-3 rounded-lg bg-white dark:bg-black border border-gray-200 dark:border-white/20 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary outline-none transition-all"
                placeholder="tu@empresa.com"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Mensaje</label>
            <textarea 
              required
              rows="4" 
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              className="w-full px-4 py-3 rounded-lg bg-white dark:bg-black border border-gray-200 dark:border-white/20 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary outline-none transition-all"
              placeholder="¿Cómo podemos ayudarte?"
            ></textarea>
          </div>

          <button 
            type="submit" 
            disabled={status === 'sending' || status === 'success'}
            className={`w-full py-4 rounded-lg font-bold text-white transition-all transform hover:scale-[1.02] flex justify-center items-center gap-2
              ${status === 'success' ? 'bg-green-500' : 'bg-primary hover:bg-blue-600'}
            `}
          >
            {status === 'sending' && (
              <svg className="animate-spin h-5 w-5 text-white" xmlns="#" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            )}
            
            {status === 'idle' && 'Enviar Mensaje'}
            {status === 'sending' && 'Enviando...'}
            {status === 'success' && '¡Mensaje Enviado!'}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;