import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const BackButton = ({ fallbackTo = '/hub', label = 'Back', className = '' }) => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate(fallbackTo);
    }
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      className={`inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-zinc-100 bg-transparent hover:bg-white/[0.05] border border-white/[0.08] hover:border-white/[0.14] px-2.5 py-1 rounded-md transition-colors duration-150 ${className}`}
    >
      <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
      <span>{label}</span>
    </button>
  );
};

export default BackButton;
