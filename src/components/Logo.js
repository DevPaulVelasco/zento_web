import React from 'react';

const Logo = ({ className }) => (
  <svg className={className} viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M25 5L5 15L25 25L45 15L25 5Z" fill="#2563EB" /> {/* Azul */}
    <path d="M5 25L25 35L45 25" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M5 35L25 45L45 35" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default Logo;