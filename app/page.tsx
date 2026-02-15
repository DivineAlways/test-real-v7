'use client';

import React from 'react';
import { useState } from 'react';
import { motion } from 'framer-motion';

const FinancialDashboard = () => {
  const [data] = useState([
    { name: 'AAPL', price: 145.30, change: '+1.20', volume: '75M' },
    { name: 'GOOGL', price: 2730.00, change: '-15.50', volume: '1.5M' },
    { name: 'AMZN', price: 3340.00, change: '+20.30', volume: '3M' },
    { name: 'TSLA', price: 750.00, change: '+5.10', volume: '25M' },
  ]);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-5">
      <motion.div
        className="bg-white rounded-lg shadow-lg p-6 w-full max-w-4xl"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-2xl font-bold mb-5 text-gray-800">Financial Trading Dashboard</h1>
        <table className="min-w-full bg-white">
          <thead>
            <tr className="w-full bg-gray-200 text-gray-600 uppercase text-sm leading-normal">
              <th className="py-3 px-6 text-left">Stock</th>
              <th className="py-3 px-6 text-left">Price ($)</th>
              <th className="py-3 px-6 text-left">Change</th>
              <th className="py-3 px-6 text-left">Volume</th>
            </tr>
          </thead>
          <tbody className="text-gray-600 text-sm font-light">
            {data.map((stock, index) => (
              <tr key={index} className="border-b border-gray-200 hover:bg-gray-100 transition duration-200">
                <td className="py-3 px-6 text-left">{stock.name}</td>
                <td className="py-3 px-6 text-left">${stock.price.toFixed(2)}</td>
                <td className={`py-3 px-6 text-left ${stock.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                  {stock.change}
                </td>
                <td className="py-3 px-6 text-left">{stock.volume}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
};

export default FinancialDashboard;