/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: 'class', // Importante para el switch Día/Noche manual
  theme: {
    extend: {
      colors: {
        // Paleta Viva
        primary: '#2563EB', // Azul Royal intenso (funciona en blanco y negro)
        accent: '#F43F5E', // Rosa rojizo para llamadas a la acción
        vividPurple: '#8B5CF6',
        vividCyan: '#06B6D4',
        
        // Fondos
        lightBg: '#F8FAFC', 
        darkBg: '#0F172A',  
        cardLight: '#FFFFFF',
        cardDark: '#1E293B',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'], 
      },
    },
  },
  plugins: [
    require('tailwind-scrollbar-hide')
  ],
}