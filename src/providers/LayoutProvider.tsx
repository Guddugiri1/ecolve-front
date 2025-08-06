import Navbar from '@/components/global/navbar';
import Footer from '@/components/home/Footer';
import React, { ReactNode } from 'react';

interface LayoutProviderProps {
  children: ReactNode;
}

const LayoutProvider: React.FC<LayoutProviderProps> = ({ children }) => {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
};

export default LayoutProvider;
