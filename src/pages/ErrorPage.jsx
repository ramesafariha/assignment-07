import React from 'react';
import { Link } from 'react-router-dom';

const ErrorPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-base-200 text-center px-4">
      <h1 className="text-9xl font-black text-slate-600">404</h1>
      <p className="text-2xl font-bold mt-5">Page Not Found</p>
      
      <Link to="/" className="btn btn-grey px-6">
      Back to Homepage
      </Link>
    </div>
  );
};

export default ErrorPage;