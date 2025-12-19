// pages/select-state.js
import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
];

const SelectState = () => {
  const router = useRouter();
  const [selectedState, setSelectedState] = useState('');

  const handleStateSelect = (state) => {
    setSelectedState(state);
    // Store selected state in localStorage
    localStorage.setItem('user_state', state);
    router.push('/');
  };

  return (
    <div className="state-selection">
      <Head>
        <title>Select Your State - BookMyShow</title>
      </Head>
      <div className="state-container">
        <h1>Select Your State</h1>
        <div className="states-grid">
          {INDIAN_STATES.map((state) => (
            <button
              key={state}
              className={`state-card ${selectedState === state ? 'selected' : ''}`}
              onClick={() => handleStateSelect(state)}
            >
              {state}
            </button>
          ))}
        </div>
      </div>
      <style jsx>{`
        .state-selection {
          padding: 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }
        .state-container {
          background: white;
          border-radius: 10px;
          padding: 2rem;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        h1 {
          text-align: center;
          color: #333;
          margin-bottom: 2rem;
        }
        .states-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          gap: 1rem;
        }
        .state-card {
          padding: 1.5rem;
          background: #f84464;
          color: white;
          border: 2px solid #f84464;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
          text-align: center;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        .state-card:hover {
          background: #f52d54;
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
        }
        .state-card.selected {
          background: #d93a5a;
          border-color: #d93a5a;
          box-shadow: inset 0 0 0 2px white;
        }
      `}</style>
    </div>
  );
};

export default SelectState;