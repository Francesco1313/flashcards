import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../constants/routes';

interface ErrorMessageProps {
  title: string;
  message?: string;
  backTo?: string;
  backLabel?: string;
}

/**
 * Reusable error message component
 * Displays error information with navigation option
 */
export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  title,
  message,
  backTo = ROUTES.STUDY,
  backLabel = 'Return to Selection',
}) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <h2 className="text-2xl font-bold text-red-600 mb-4">{title}</h2>
      {message && <p className="text-gray-600 mb-4">{message}</p>}
      <Link to={backTo} className="text-indigo-600 hover:underline">
        {backLabel}
      </Link>
    </div>
  );
};

