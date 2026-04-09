import React from 'react';
import { Shield, KeyRound, Fingerprint, AlertCircle } from 'lucide-react';

export default function Security() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-md mx-auto fade-in">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold">Security Settings</h1>
        <p className="text-xl text-gray-400">Keep your account safe</p>
      </header>

      <div className="flex flex-col gap-4 mt-4">
        <button className="card flex items-center justify-between tap-target focus:ring focus:ring-primary text-left">
          <div className="flex items-center gap-4">
            <div aria-hidden="true" className="w-14 h-14 rounded-full bg-blue-500/20 text-blue-500 flex items-center justify-center">
              <KeyRound size={32} />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-semibold">Change UPI PIN</span>
              <span className="text-lg text-gray-400">Update your 6-digit PIN</span>
            </div>
          </div>
        </button>

        <button className="card flex items-center justify-between tap-target focus:ring focus:ring-primary text-left">
          <div className="flex items-center gap-4">
            <div aria-hidden="true" className="w-14 h-14 rounded-full bg-purple-500/20 text-purple-500 flex items-center justify-center">
              <Fingerprint size={32} />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-semibold">Biometric Lock</span>
              <span className="text-lg text-green-400">Enabled</span>
            </div>
          </div>
        </button>

        <button className="card flex items-center justify-between tap-target border border-red-500/30 text-left focus:ring focus:ring-red-500">
          <div className="flex items-center gap-4">
            <div aria-hidden="true" className="w-14 h-14 rounded-full bg-red-500/20 text-red-500 flex items-center justify-center">
              <AlertCircle size={32} />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-semibold text-red-400">Block Account</span>
              <span className="text-lg text-gray-400">In case of lost phone</span>
            </div>
          </div>
        </button>
      </div>

      <div className="mt-8 p-6 bg-green-500/10 rounded-3xl border border-green-500/20 flex flex-col items-center text-center gap-3">
        <Shield size={48} className="text-green-500" />
        <h2 className="text-2xl font-bold">Your Account is Secure</h2>
        <p className="text-lg text-gray-400">VoicePay uses bank-grade encryption to protect your payments.</p>
      </div>
    </div>
  );
}
