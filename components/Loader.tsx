
import React from 'react';

interface LoaderProps {
  message: string;
}

const Loader: React.FC<LoaderProps> = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 bg-brand-light rounded-lg shadow-inner">
      <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-brand-primary mb-4"></div>
      <p className="text-brand-primary font-semibold">{message}</p>
    </div>
  );
};

export default Loader;
