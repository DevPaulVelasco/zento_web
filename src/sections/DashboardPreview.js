import React from 'react';

const DashboardPreview = () => {
  return (
    <section id="dashboard" className="py-24 bg-gray-50 dark:bg-darkbg transition-colors duration-500 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Textos  */}
        <div className="text-center mb-16">
          <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">
            Vista Previa
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Control total en una sola pantalla
          </h3>
        </div>

        {/* LA INTERFAZ  */}
        <div className="relative rounded-2xl bg-white dark:bg-[#0f1117] border border-gray-200 dark:border-gray-800 shadow-2xl overflow-hidden ring-1 ring-gray-900/5">
          
          {/* Barra superior del App (Simulada) */}
          <div className="h-12 bg-gray-100 dark:bg-[#1a1d24] border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-4">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
            <div className="hidden md:flex bg-gray-200 dark:bg-black/50 px-3 py-1 rounded text-xs text-gray-500 font-mono">
              zento-security-dashboard.v2
            </div>
            <div className="w-16"></div>
          </div>

          <div className="flex h-[600px] md:h-[700px]">
            
            {/* Sidebar (Barra Lateral) */}
            <div className="hidden md:flex w-64 flex-col border-r border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-[#0f1117] p-4">
              <div className="space-y-1">
                <div className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Plataforma</div>
                {['General', 'Amenazas', 'Tráfico', 'Usuarios'].map((item, index) => (
                  <button key={item} className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${index === 0 ? 'bg-primary/10 text-primary' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5'}`}>
                    {item}
                  </button>
                ))}
              </div>
              <div className="mt-8 space-y-1">
                <div className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Configuración</div>
                {['API Keys', 'Webhooks', 'Facturación'].map((item) => (
                  <button key={item} className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5 transition-colors">
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Área Principal  */}
            <div className="flex-1 overflow-auto bg-gray-50/50 dark:bg-black/20 p-6 md:p-8">
              
              {/* Header interno */}
              <div className="flex justify-between items-end mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Resumen General</h2>
                  <p className="text-sm text-gray-500">Actualizado hace 2 minutos</p>
                </div>
                <button className="bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-lg shadow-primary/20 transition-all">
                  Exportar Reporte
                </button>
              </div>

              {/* Grid de Stats  */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {/* Card 1 */}
                <div className="bg-white dark:bg-[#1a1d24] p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-2 bg-red-500/10 rounded-lg text-red-500">
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                    </div>
                    <span className="text-xs font-medium bg-red-100 text-red-800 px-2 py-0.5 rounded-full">+12%</span>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">2,543</div>
                  <div className="text-sm text-gray-500">Amenazas Bloqueadas</div>
                </div>

                {/* Card 2 */}
                <div className="bg-white dark:bg-[#1a1d24] p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-2 bg-green-500/10 rounded-lg text-green-500">
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <span className="text-xs font-medium bg-green-100 text-green-800 px-2 py-0.5 rounded-full">99.99%</span>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">Activo</div>
                  <div className="text-sm text-gray-500">Estado del Sistema</div>
                </div>

                {/* Card 3 */}
                <div className="bg-white dark:bg-[#1a1d24] p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                    </div>
                    <span className="text-xs font-medium bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">+2.4k</span>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">45ms</div>
                  <div className="text-sm text-gray-500">Latencia Global</div>
                </div>
              </div>

              {/* Gráfica Principal */}
              <div className="bg-white dark:bg-[#1a1d24] p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm mb-8">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Tráfico de Red (24h)</h3>
                <div className="h-64 flex items-end justify-between gap-1">
                  {[30, 45, 35, 60, 50, 75, 55, 40, 65, 80, 70, 90, 60, 75, 50, 45, 65, 55, 80, 95, 85, 60, 70, 50].map((h, i) => (
                    <div key={i} className="w-full bg-primary/20 rounded-t-sm hover:bg-primary transition-colors relative group" style={{height: `${h}%`}}>
                       <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                         {h}%
                       </div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between text-xs text-gray-400 mt-2">
                  <span>00:00</span>
                  <span>06:00</span>
                  <span>12:00</span>
                  <span>18:00</span>
                  <span>24:00</span>
                </div>
              </div>

              {/* Lista de Logs*/}
              <div className="bg-white dark:bg-[#1a1d24] rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800">
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">Actividad Reciente</h3>
                </div>
                <div className="divide-y divide-gray-200 dark:divide-gray-800">
                  {[
                    { ip: '192.168.1.10', action: 'Login exitoso', status: 'success', time: 'Hace 2 min' },
                    { ip: '45.22.11.90', action: 'Intento SQL Injection', status: 'danger', time: 'Hace 5 min' },
                    { ip: '10.0.0.55', action: 'Actualización de Firewall', status: 'info', time: 'Hace 12 min' },
                  ].map((log, i) => (
                    <div key={i} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className={`w-2 h-2 rounded-full ${log.status === 'success' ? 'bg-green-500' : log.status === 'danger' ? 'bg-red-500' : 'bg-blue-500'}`}></div>
                        <span className="text-sm font-mono text-gray-600 dark:text-gray-300">{log.ip}</span>
                        <span className="text-sm text-gray-900 dark:text-white font-medium">{log.action}</span>
                      </div>
                      <span className="text-xs text-gray-400">{log.time}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default DashboardPreview;