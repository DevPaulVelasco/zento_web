import React, { useState } from 'react';

const Hero = () => {
  const [isAuditing, setIsAuditing] = useState(false);

  // 1. Lógica para Auditar
  const handleAudit = () => {
    setIsAuditing(true);
    // Simular escaneo
    setTimeout(() => {
      setIsAuditing(false);
      alert("👍");
    }, 2500);
  };

  // 2. Lógica para Documentación
  const handleDocs = () => {
    const confirmDocs = window.confirm("👍");
    if (confirmDocs) {
      window.open('#', '_blank');
      console.log("Abriendo documentación...");
    }
  };

  return (
    <section id="inicio" className="relative pt-32 pb-20 md:pt-48 md:pb-32 bg-gray-50 dark:bg-darkbg overflow-hidden transition-colors duration-500">
      
      {/* Fondo Ambiental */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[20%] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] animate-pulse-slow"></div>
        <div className="absolute top-[20%] right-[10%] w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center">
          
          {/* Badge */}
          <div className="opacity-0 animate-fade-in-up">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/50 dark:bg-white/5 border border-gray-200 dark:border-white/10 backdrop-blur-md text-xs font-medium text-gray-600 dark:text-gray-300 mb-8">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              Estado del sistema: Protegido
            </span>
          </div>

          {/* Título */}
          <h1 className="opacity-0 animate-fade-in-up max-w-4xl text-5xl md:text-7xl font-bold tracking-tight text-gray-900 dark:text-white mb-6">
            Seguridad invisible para tu <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-primary to-blue-600">
              infraestructura digital.
            </span>
          </h1>

          <p className="opacity-0 animate-fade-in-up-delay max-w-2xl text-lg md:text-xl text-gray-500 dark:text-gray-400 mb-10 leading-relaxed">
            Zento monitorea, detecta y neutraliza amenazas en tiempo real. Protección de grado militar simplificada para desarrolladores.
          </p>
          
          {/* Botones Interactivos */}
          <div className="opacity-0 animate-fade-in-up-delay flex flex-col sm:flex-row gap-4 w-full justify-center mb-16">
            
            {/* Botón Auditar */}
            <button 
              onClick={handleAudit}
              disabled={isAuditing}
              className={`
                px-8 py-4 rounded-full font-medium text-lg transition-all duration-300 flex items-center justify-center gap-2
                bg-gray-900 dark:bg-white text-white dark:text-black 
                ${isAuditing ? 'opacity-80 cursor-wait' : 'hover:scale-105 hover:shadow-xl'}
              `}
            >
              {isAuditing ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-current" xmlns="#" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Analizando...
                </>
              ) : (
                'Auditar mi sitio'
              )}
            </button>

            {/* Botón Documentación */}
            <button 
              onClick={handleDocs}
              className="px-8 py-4 bg-transparent border border-gray-300 dark:border-white/20 text-gray-900 dark:text-white rounded-full font-medium text-lg hover:bg-gray-100 dark:hover:bg-white/10 transition-all backdrop-blur-sm"
            >
              Ver documentación
            </button>
          </div>

          {/* TERMINAL  */}
          <div className="opacity-0 animate-fade-in-up-delay w-full max-w-5xl relative">
            <div className="relative rounded-xl bg-[#0f1117] border border-gray-800 shadow-2xl overflow-hidden text-left font-mono text-sm leading-relaxed">
              
              {/* Barra Superior Terminal */}
              <div className="bg-[#1a1d24] px-4 py-3 flex items-center justify-between border-b border-gray-800">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                </div>
                <div className="text-gray-500 text-xs">root@zento-security:~</div>
                <div className="w-10"></div>
              </div>

              {/* Cuerpo de la Terminal */}
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* COLUMNA 1: Logs y Comandos */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-gray-400">
                    <span className="text-green-400">➜</span>
                    <span>~</span>
                    <span className="text-white">zento audit --target=production --deep</span>
                  </div>
                  
                  <div className="text-blue-400">ℹ Inicializando motor de escaneo v2.4.0...</div>
                  <div className="text-gray-600 border-t border-dashed border-gray-700 w-full my-2"></div>
                  
                  {/* JSON Simulado */}
                  <div className="text-yellow-100 opacity-90 font-light">
                    <span className="text-purple-400">const</span> config = {'{'}
                    <div className="pl-4 border-l-2 border-gray-800 ml-1 mt-1">
                      mode: <span className="text-green-400">'aggressive'</span>,<br/>
                      firewall: <span className="text-blue-400">true</span>,<br/>
                      encryption: <span className="text-green-400">'AES-256-GCM'</span>,<br/>
                      whiteList: [<span className="text-green-400">'192.168.1.5'</span>]
                    </div>
                    {'}'}
                  </div>

                  <div className="pt-4 space-y-2">
                    <div className="flex justify-between items-center bg-white/5 p-2 rounded border border-white/5">
                      <span className="text-gray-300">Verificando SSL/TLS</span>
                      <span className="text-green-500 text-xs font-bold bg-green-500/10 px-2 py-0.5 rounded border border-green-500/20">PASSED</span>
                    </div>
                    <div className="flex justify-between items-center bg-white/5 p-2 rounded border border-white/5">
                      <span className="text-gray-300">Inyección SQL</span>
                      <span className="text-green-500 text-xs font-bold bg-green-500/10 px-2 py-0.5 rounded border border-green-500/20">BLOCKED</span>
                    </div>
                    <div className="flex justify-between items-center bg-white/5 p-2 rounded border border-white/5">
                      <span className="text-gray-300">Ataques XSS</span>
                      <span className="text-green-500 text-xs font-bold bg-green-500/10 px-2 py-0.5 rounded border border-green-500/20">CLEAN</span>
                    </div>
                  </div>
                  
                  <div className="pt-2 flex items-center gap-2">
                    <span className="text-green-400">➜</span>
                    <span className="animate-pulse bg-gray-500 w-2 h-4 block"></span>
                  </div>
                </div>

                {/* COLUMNA 2: Visualización de Datos */}
                <div className="hidden md:flex flex-col justify-between border-l border-gray-800 pl-8 space-y-6">
                  
                  {/* Gráfica de Barras */}
                  <div>
                    <h3 className="text-gray-500 text-xs uppercase tracking-wider mb-4 flex items-center gap-2">
                      <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                      Tráfico Entrante
                    </h3>
                    <div className="flex items-end gap-2 h-32 border-b border-gray-800 pb-1">
                      {[40, 60, 45, 90, 30, 70, 55, 65, 80, 50, 95, 40].map((h, i) => (
                        <div key={i} style={{height: `${h}%`}} className="flex-1 bg-gradient-to-t from-primary/10 to-primary/40 hover:to-primary/80 transition-all rounded-t-sm"></div>
                      ))}
                    </div>
                  </div>

                  {/* Lista de Amenazas */}
                  <div>
                    <h3 className="text-gray-500 text-xs uppercase tracking-wider mb-3 flex items-center gap-2">
                      <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                      Amenazas Recientes
                    </h3>
                    <div className="space-y-2">
                      {[
                        { ip: '192.168.0.101', type: 'DDoS Attempt', time: '2s' },
                        { ip: '45.22.19.112', type: 'Brute Force', time: '14s' },
                        { ip: '10.0.5.22', type: 'Malware Payload', time: '45s' },
                      ].map((threat, i) => (
                        <div key={i} className="flex items-center justify-between bg-red-500/5 hover:bg-red-500/10 transition-colors p-2.5 rounded border border-red-500/10">
                          <div className="flex items-center gap-3">
                             <span className="text-gray-300 font-mono text-xs">{threat.ip}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-red-400 text-xs font-medium">{threat.type}</span>
                            <span className="text-gray-600 text-[10px]">{threat.time}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;