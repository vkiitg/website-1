
import React, { useState } from 'react';
import { Mail, ArrowRight, Loader2 } from 'lucide-react';

const Logo = ({ className = "" }: { className?: string }) => (
  <div className={`flex flex-col items-center ${className}`}>
    <div className="relative w-20 h-20 mb-4">
      <svg viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <path d="M45 110C45 110 40 105 35 95C30 85 25 75 25 60C25 35 45 15 70 15C95 15 115 35 115 60C115 85 95 105 70 105H45" fill="#F59E0B" transform="translate(-25, 0)" />
        <rect x="38" y="95" width="24" height="4" rx="2" fill="#D97706" />
        <rect x="40" y="101" width="20" height="4" rx="2" fill="#D97706" />
        <rect x="42" y="107" width="16" height="4" rx="2" fill="#D97706" />
        <circle cx="50" cy="40" r="3" fill="white" />
        <circle cx="35" cy="55" r="3" fill="white" />
        <circle cx="65" cy="55" r="3" fill="white" />
        <circle cx="50" cy="70" r="3" fill="white" />
        <path d="M50 40V70M35 55H65M50 40L35 55M50 40L65 55M50 70L35 55M50 70L65 55" stroke="white" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
    <span className="text-4xl font-black text-white leading-none tracking-tight">JuniorMath</span>
    <span className="text-xs font-bold text-white/80 tracking-[0.2em] uppercase mt-2">Helping child to grow in maths</span>
  </div>
);

interface LoginProps {
  onLogin: (email: string) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError('Please enter your email to continue.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Hmm, that doesn’t look like a valid email.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLogin(email);
    }, 1200);
  };

  return (
    <div className="flex items-center justify-center w-full">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden border border-blue-100 animate-in fade-in zoom-in-95 duration-500">
        <div className="bg-[#4b2c85] p-10 text-white text-center relative overflow-hidden">
          <div className="relative z-10">
             <Logo />
          </div>
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full"></div>
          <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-white/10 rounded-full"></div>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div>
            <label htmlFor="email" className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">
              Email Address
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-[#4b2c85] transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@school.com"
                className="block w-full pl-11 pr-4 py-3.5 bg-slate-50 border-2 border-slate-100 rounded-xl focus:ring-0 focus:border-[#4b2c85] outline-none transition-all text-slate-700 font-medium"
              />
            </div>
            {error && <p className="mt-2 text-sm text-rose-500 font-medium ml-1">{error}</p>}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#4b2c85] hover:bg-[#3a2267] text-white font-black py-4 rounded-xl shadow-lg shadow-purple-100 transition-all flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-70"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                Entering...
              </>
            ) : (
              <>
                Enter the Classroom
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;