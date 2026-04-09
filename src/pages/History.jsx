import React from 'react';
import { ArrowUpRight, ArrowDownLeft, Calendar } from 'lucide-react';

export default function History() {
  const transactions = [
    { id: 1, type: 'sent', name: 'Ramesh Kumar', amount: '₹500', date: 'Today, 2:30 PM', status: 'Success' },
    { id: 2, type: 'received', name: 'Electricity Bill', amount: '₹1,250', date: 'Yesterday', status: 'Success' },
    { id: 3, type: 'sent', name: 'Suresh Grocery', amount: '₹320', date: '10 Apr', status: 'Success' },
  ];

  return (
    <div className="flex flex-col gap-6 w-full max-w-md mx-auto fade-in">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold">Transaction History</h1>
        <p className="text-xl text-gray-400">Your recent payments</p>
      </header>

      <div className="flex flex-col gap-4 mt-4">
        {transactions.map((tx) => (
          <div key={tx.id} className="card flex items-center justify-between tap-target">
            <div className="flex items-center gap-4">
              <div aria-hidden="true" className={`w-14 h-14 rounded-full flex items-center justify-center ${tx.type === 'sent' ? 'bg-red-500/20 text-red-500' : 'bg-green-500/20 text-green-500'}`}>
                {tx.type === 'sent' ? <ArrowUpRight size={32} /> : <ArrowDownLeft size={32} />}
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-semibold">{tx.name}</span>
                <span className="text-lg text-gray-400 flex items-center gap-2">
                  <Calendar size={16} /> {tx.date}
                </span>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <span className={`text-2xl font-bold ${tx.type === 'sent' ? '' : 'text-green-500'}`}>
                {tx.type === 'sent' ? '-' : '+'}{tx.amount}
              </span>
              <span className="text-sm text-gray-400">{tx.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
