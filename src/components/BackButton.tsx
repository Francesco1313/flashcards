import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ROUTES } from '../constants/routes';

interface BackButtonProps {
  to?: string;
  label?: string;
  className?: string;
}

/**
 * Reusable back button component
 * Provides consistent navigation with arrow icon
 */
export const BackButton: React.FC<BackButtonProps> = ({ 
  to = ROUTES.HOME, 
  label = 'Back',
  className = 'inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors font-medium'
}) => {
  return (
    <Link to={to} className={className}>
      <ArrowLeft className="w-5 h-5 mr-2" />
      {label}
    </Link>
  );
};

