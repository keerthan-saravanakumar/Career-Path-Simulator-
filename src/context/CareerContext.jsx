import React, { createContext, useContext, useState } from 'react';

const CareerContext = createContext();

export const useCareer = () => useContext(CareerContext);

export const CareerProvider = ({ children }) => {
  const [currentSimulation, setCurrentSimulation] = useState(null);
  
  return (
    <CareerContext.Provider value={{ currentSimulation, setCurrentSimulation }}>
      {children}
    </CareerContext.Provider>
  );
};
