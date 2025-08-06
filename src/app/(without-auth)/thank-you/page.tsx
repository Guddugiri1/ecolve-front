"use client"
import React from 'react';
import { useRouter } from 'next/navigation';

const ThankYou: React.FC = () => {
  const router = useRouter();

  const handleBack = () => {
    router.push('/');
  };

  return (
    <div className="min-[60dvh] flex items-center justify-center bg-gray-100 py-10 px-2">
      <div className="bg-white p-8 rounded-lg shadow-sm w-full max-w-md text-center">
        <h2 className="text-3xl font-bold text-accent mb-4">Thank You!</h2>
        <p className="text-gray-700 mb-6">
          Your message has been successfully submitted. We will get back to you soon.
        </p>
        <button
          onClick={handleBack}
          className="bg-accent text-white py-2 px-4 rounded-lg hover:bg-primary transition duration-300 cursor-pointer"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default ThankYou;