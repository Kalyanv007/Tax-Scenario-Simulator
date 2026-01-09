import React from 'react';
import TaxBreakdown from '../components/TaxBreakdown';
import './TaxBreakdownPage.css';

const TaxBreakdownPage = () => {
  return (
    <div className="tax-breakdown-page">
      <h1>Tax Breakdown</h1>
      <TaxBreakdown />
    </div>
  );
};

export default TaxBreakdownPage;