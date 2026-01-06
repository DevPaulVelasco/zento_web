import React from 'react';

const Features = () => {
  return (
    <section id="servicios" className="py-24 bg-white dark:bg-darkbg transition-colors duration-500 relative">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Encabezado de la sección */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">
            Arsenal de Seguridad
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Protección integral, <br />
            <span className="text-gray-400 dark:text-gray-500">sin comprometer la velocidad.</span>
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Zento reemplaza a 5 herramientas diferentes. Unificamos la seguridad perimetral, el monitoreo de logs y la prevención de fraudes en una sola plataforma.
          </p>
        </div>

        {/* BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Tarjeta Grande (Zero-Trust) */}
          <div className="md:col-span-2 relative group overflow-hidden rounded-3xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 p-8 hover:border-primary/50 transition-colors duration-300">
            <div className="relative z-10">
              <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Autenticación Zero-Trust</h4>
              <p className="text-gray-600 dark:text-gray-400 max-w-md">
                Nunca confiamos, siempre verificamos. Implementa autenticación biométrica y 2FA en tus aplicaciones con una sola línea de código.
              </p>
            </div>
            {/* Elemento decorativo de fondo */}
            <div className="absolute right-0 bottom-0 w-64 h-64 bg-gradient-to-tl from-primary/20 to-transparent rounded-tl-full opacity-50 group-hover:scale-110 transition-transform duration-500"></div>
          </div>

          {/* Tarjeta Alta  */}
          <div className="md:row-span-2 relative group overflow-hidden rounded-3xl bg-gray-900 dark:bg-black border border-gray-800 dark:border-white/10 p-8 hover:border-primary/50 transition-colors duration-300 flex flex-col justify-between">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            
            {/* Contenido Superior */}
            <div className="relative z-10">
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center text-purple-400 mb-6">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h4 className="text-2xl font-bold text-white mb-3">Velocidad Supersónica</h4>
              <p className="text-gray-400 mb-6">
                Latencia menor a 20ms en todo el mundo gracias a nuestra red Edge global.
              </p>
            </div>

            {/* Mini gráfico animado (Ahora se queda abajo gracias a flex justify-between) */}
            <div className="relative z-10 flex items-end gap-1 h-32 mt-4"> 
              <div className="w-1/4 bg-purple-500/30 h-1/2 rounded-t"></div>
              <div className="w-1/4 bg-purple-500/50 h-3/4 rounded-t"></div>
              <div className="w-1/4 bg-purple-500/70 h-full rounded-t animate-pulse"></div>
              <div className="w-1/4 bg-purple-500/40 h-2/3 rounded-t"></div>
            </div>
          </div>

          {/* Tarjeta Normal 1 (Encriptación) */}
          <div className="relative group overflow-hidden rounded-3xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 p-8 hover:border-primary/50 transition-colors duration-300">
            <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center text-blue-400 mb-6">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
            </div>
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Encriptación AES-256</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Tus datos viajan y descansan seguros. Nadie, ni siquiera nosotros, puede leerlos.
            </p>
          </div>

          {/* Tarjeta Normal 2  */}
          <div className="relative group overflow-hidden rounded-3xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 p-8 hover:border-primary/50 transition-colors duration-300">
            <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center text-green-400 mb-6">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
            </div>
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Firewall Inteligente</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              IA que aprende de los ataques para bloquear nuevas amenazas automáticamente.
            </p>
          </div>

          {/* Tarjeta Ancha Inferior */}
          <div className="md:col-span-3 relative group overflow-hidden rounded-3xl bg-gradient-to-r from-gray-900 to-gray-800 border border-gray-700 p-8 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-left">
              <h4 className="text-2xl font-bold text-white mb-2">¿Listo para blindar tu código?</h4>
              <p className="text-gray-400">Integra Zento en menos de 5 minutos con nuestro SDK.</p>
            </div>
            
            {/* "Código" */}
            <div className="bg-black/50 p-4 rounded-lg font-mono text-sm text-gray-300 w-full md:w-auto border border-gray-700 shadow-inner">
              <span className="text-purple-400">npm</span> install @zento/security
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Features;