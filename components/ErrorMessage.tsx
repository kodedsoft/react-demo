import React from 'react';

interface ErrorMessageProps {
  message: string;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => (
  <div className="text-center p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
    <strong>Oops!</strong> {message}
  </div>
);

export default ErrorMessage;
