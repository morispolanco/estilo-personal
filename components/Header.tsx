
import React from 'react';
import { NavLink } from 'react-router-dom';

const Header: React.FC = () => {
  const activeLinkClass = "text-white bg-brand-secondary px-3 py-2 rounded-md text-sm font-medium";
  const inactiveLinkClass = "text-blue-100 hover:bg-brand-primary hover:text-white px-3 py-2 rounded-md text-sm font-medium";

  return (
    <header className="bg-brand-primary shadow-lg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <span className="text-white text-xl font-bold">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 inline-block mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Agente de Estilo IA
            </span>
          </div>
          <nav className="flex space-x-4">
            <NavLink
              to="/"
              className={({ isActive }) => isActive ? activeLinkClass : inactiveLinkClass}
            >
              Principal
            </NavLink>
            <NavLink
              to="/admin"
              className={({ isActive }) => isActive ? activeLinkClass : inactiveLinkClass}
            >
              Admin
            </NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
