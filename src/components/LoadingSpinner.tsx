import React from 'react';

interface LoadingSpinnerProps {
  size?: 'small' | 'medium' | 'large';
  message?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'medium',
  message
}) => {
  const sizeClasses = {
    small: 'w2 h2',
    medium: 'w3 h3',
    large: 'w4 h4',
  };

  return (
    <div className="flex flex-column items-center justify-center pa4">
      <div
        className={`${sizeClasses[size]} ba bw2 b--dark-green br-100 animate-spin`}
        style={{
          borderTopColor: 'transparent',
          animation: 'spin 1s linear infinite',
        }}
      />
      {message && <p className="mt3 f5 dark-gray">{message}</p>}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
      `}</style>
    </div>
  );
};
