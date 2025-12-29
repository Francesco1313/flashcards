import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface NavigationButtonProps {
  icon: LucideIcon;
  title: string;
  description: string;
  onClick: () => void;
  colorScheme: 'indigo' | 'purple' | 'emerald';
  ariaLabel: string;
}

/**
 * Reusable navigation button component for the home page
 * Provides consistent styling and behavior for mode selection buttons
 */
export const NavigationButton: React.FC<NavigationButtonProps> = ({
  icon: Icon,
  title,
  description,
  onClick,
  colorScheme,
  ariaLabel,
}) => {
  const colorClasses = {
    indigo: {
      border: 'border-indigo-100 hover:border-indigo-500',
      iconBg: 'bg-indigo-100 group-hover:bg-indigo-600',
      iconColor: 'text-indigo-600 group-hover:text-white',
    },
    purple: {
      border: 'border-purple-100 hover:border-purple-500',
      iconBg: 'bg-purple-100 group-hover:bg-purple-600',
      iconColor: 'text-purple-600 group-hover:text-white',
    },
    emerald: {
      border: 'border-emerald-100 hover:border-emerald-500',
      iconBg: 'bg-emerald-100 group-hover:bg-emerald-600',
      iconColor: 'text-emerald-600 group-hover:text-white',
    },
  };

  const colors = colorClasses[colorScheme];

  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center p-4 bg-white border-2 ${colors.border} rounded-xl hover:shadow-md transition-all group text-left`}
      aria-label={ariaLabel}
    >
      <div className={`${colors.iconBg} p-3 rounded-lg transition-colors`}>
        <Icon className={`w-6 h-6 ${colors.iconColor}`} />
      </div>
      <div className="ml-4">
        <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
    </button>
  );
};

