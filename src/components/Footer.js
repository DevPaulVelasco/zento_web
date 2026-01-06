import React from 'react';
// 1. IMPORTANTE: Ahora sí necesitamos estas líneas activas
import logoLight from '../assets/logo-light-mode.png'; 
import logoDark from '../assets/logo-dark-mode.png';

const Footer = () => {
  // Mantenemos el año dinámico para que no tengas que cambiarlo manualmente
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-black border-t border-gray-200 dark:border-white/10 pt-16 pb-8 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Columna 1: Logo */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              
              {/* Lógica de imágenes Light/Dark */}
              {/* Imagen para modo claro (desaparece en dark) */}
              <img 
                src={logoLight} 
                alt="Zento Logo" 
                className="h-8 w-auto block dark:hidden" 
              />
              {/* Imagen para modo oscuro (aparece solo en dark) */}
              <img 
                src={logoDark} 
                alt="Zento Logo" 
                className="h-8 w-auto hidden dark:block" 
              />
              
              {/* He dejado el texto Zento. Si tu logo ya trae el nombre, borra esta línea de abajo */}
              <span className="text-2xl font-bold text-gray-900 dark:text-white">Zento.</span>
            </div>
            
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
              Plataforma de ciberseguridad avanzada para desarrolladores modernos. Protege tu stack en tiempo real.
            </p>
          </div>

          {/* Columna 2: Producto */}
          <div>
            <h4 className="text-gray-900 dark:text-white font-bold mb-4">Producto</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li><a href="#features" className="hover:text-primary transition-colors">Características</a></li>
              <li><a href="#pricing" className="hover:text-primary transition-colors">Precios</a></li>
              <li><a href="/" className="hover:text-primary transition-colors">Integraciones</a></li>
              <li><a href="/" className="hover:text-primary transition-colors">Changelog</a></li>
            </ul>
          </div>

          {/* Columna 3: Empresa */}
          <div>
            <h4 className="text-gray-900 dark:text-white font-bold mb-4">Empresa</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li><a href="/" className="hover:text-primary transition-colors">Sobre Nosotros</a></li>
              <li><a href="/" className="hover:text-primary transition-colors">Legal</a></li>
              <li><a href="/" className="hover:text-primary transition-colors">Privacidad</a></li>
              <li><a href="mailto:contacto@zento.com" className="hover:text-primary transition-colors">Contacto</a></li>
            </ul>
          </div>

          {/* Columna 4: Social */}
          <div>
            <h4 className="text-gray-900 dark:text-white font-bold mb-4">Sígueme</h4>
            <div className="flex gap-4">
              <a href="https://github.com/DevPaulVelasco" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center text-gray-600 dark:text-white hover:bg-primary hover:text-white transition-all" aria-label="Github">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              </a>
              <a href="https://www.linkedin.com/in/paul-velasco-95843b379" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center text-gray-600 dark:text-white hover:bg-primary hover:text-white transition-all" aria-label="LinkedIn">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
            </div>
          </div>
          
        </div>

        {/* Barra inferior */}
        <div className="border-t border-gray-200 dark:border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            © {currentYear} Zento Security Inc. Todos los derechos reservados.
          </p>
          <div className="flex gap-6 text-sm text-gray-500 dark:text-gray-400">
            <a href="/" className="cursor-pointer hover:text-primary transition-colors">Privacy Policy</a>
            <a href="/" className="cursor-pointer hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;