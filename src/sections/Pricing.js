import React, { useState } from 'react';

const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section id="pricing" className="py-24 bg-gray-50 dark:bg-darkbg transition-colors duration-500 relative overflow-hidden">
      <section id="planes" className="py-20 bg-gray-50 dark:bg-darkbg transition-colors duration-300"></section>
      {/* Fondo decorativo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Encabezado y Switch */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">
            Planes Flexibles
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Escala tu seguridad <br />
            <span className="text-gray-400">sin romper el banco.</span>
          </h3>
          
          {/* Switch Mensual / Anual */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <span className={`text-sm font-medium ${!isAnnual ? 'text-gray-900 dark:text-white' : 'text-gray-500'}`}>Mensual</span>
            <button 
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative w-14 h-8 bg-gray-200 dark:bg-gray-800 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:focus:ring-offset-darkbg"
            >
              <div className={`absolute top-1 left-1 w-6 h-6 bg-white dark:bg-primary rounded-full shadow-md transform transition-transform duration-300 ${isAnnual ? 'translate-x-6' : 'translate-x-0'}`}></div>
            </button>
            <span className={`text-sm font-medium ${isAnnual ? 'text-gray-900 dark:text-white' : 'text-gray-500'}`}>
              Anual <span className="text-xs text-green-500 font-bold ml-1">(-50%)</span>
            </span>
          </div>
        </div>

        {/* Tarjetas de Precios */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          
          {/* Plan Básico */}
          <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-8 hover:border-gray-300 dark:hover:border-white/20 transition-all duration-300">
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Dev / Starter</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Para proyectos personales y pruebas.</p>
            <div className="flex items-baseline mb-6">
              <span className="text-4xl font-bold text-gray-900 dark:text-white">${isAnnual ? '0' : '0'}</span>
              <span className="text-gray-500 ml-2">/mes</span>
            </div>
            <button className="w-full py-3 px-4 bg-gray-100 dark:bg-white/10 text-gray-900 dark:text-white font-semibold rounded-lg hover:bg-gray-200 dark:hover:bg-white/20 transition-colors">
              Comenzar Gratis
            </button>
            <ul className="mt-8 space-y-4 text-sm text-gray-600 dark:text-gray-300">
              <li className="flex items-center gap-3"><span className="text-green-500">✓</span> 1 Proyecto</li>
              <li className="flex items-center gap-3"><span className="text-green-500">✓</span> Monitoreo Básico</li>
              <li className="flex items-center gap-3"><span className="text-green-500">✓</span> 5,000 Peticiones/mes</li>
              <li className="flex items-center gap-3 text-gray-400 dark:text-gray-600"><span className="text-gray-400">✕</span> Sin soporte prioritario</li>
            </ul>
          </div>

          {/* Plan PRO  */}
          <div className="relative bg-gray-900 dark:bg-black border border-primary/50 rounded-2xl p-8 shadow-2xl shadow-primary/20 transform md:scale-105 z-10">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-primary to-blue-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
              Recomendado
            </div>
            <h4 className="text-xl font-bold text-white mb-2">Team Security</h4>
            <p className="text-sm text-gray-400 mb-6">Protección total para startups.</p>
            <div className="flex items-baseline mb-6">
              <span className="text-5xl font-bold text-white">${isAnnual ? '59' : '99'}</span>
              <span className="text-gray-400 ml-2">/mes</span>
            </div>
            <button className="w-full py-3 px-4 bg-primary text-white font-bold rounded-lg hover:bg-blue-600 transition-colors shadow-lg shadow-primary/40">
              Prueba Gratuita de 14 días
            </button>
            <ul className="mt-8 space-y-4 text-sm text-gray-300">
              <li className="flex items-center gap-3"><span className="text-primary">✓</span> 10 Proyectos</li>
              <li className="flex items-center gap-3"><span className="text-primary">✓</span> Protección DDoS Avanzada</li>
              <li className="flex items-center gap-3"><span className="text-primary">✓</span> 1M Peticiones/mes</li>
              <li className="flex items-center gap-3"><span className="text-primary">✓</span> Auditoría de código IA</li>
              <li className="flex items-center gap-3"><span className="text-primary">✓</span> Soporte 24/7</li>
            </ul>
          </div>

          {/* Plan Enterprise */}
          <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-8 hover:border-gray-300 dark:hover:border-white/20 transition-all duration-300">
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Enterprise</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Para infraestructuras críticas.</p>
            <div className="flex items-baseline mb-6">
              <span className="text-4xl font-bold text-gray-900 dark:text-white">Custom</span>
            </div>
            <button className="w-full py-3 px-4 bg-transparent border border-gray-300 dark:border-white/20 text-gray-900 dark:text-white font-semibold rounded-lg hover:bg-gray-50 dark:hover:bg-white/10 transition-colors">
              Contactar Ventas
            </button>
            <ul className="mt-8 space-y-4 text-sm text-gray-600 dark:text-gray-300">
              <li className="flex items-center gap-3"><span className="text-green-500">✓</span> Proyectos Ilimitados</li>
              <li className="flex items-center gap-3"><span className="text-green-500">✓</span> On-premise disponible</li>
              <li className="flex items-center gap-3"><span className="text-green-500">✓</span> SLA Garantizado 99.99%</li>
              <li className="flex items-center gap-3"><span className="text-green-500">✓</span> Ingeniero dedicado</li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Pricing;