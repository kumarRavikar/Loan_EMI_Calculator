import React from 'react';
import { createRoot } from 'react-dom/client';
import LoanEmiCalculator from './LoanEmiCalculator.jsx';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode><LoanEmiCalculator /></React.StrictMode>
);
