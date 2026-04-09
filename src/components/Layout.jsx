import React from 'react';
import { Outlet } from 'react-router-dom';
import BottomNav from './BottomNav';

export default function Layout() {
  return (
    <div className="flex flex-col h-screen overflow-hidden bg-dark-900 text-gray-50 pb-[80px]">
      <main className="flex-1 overflow-y-auto px-4 py-6">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}
