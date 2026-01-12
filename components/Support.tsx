
import React from 'react';
import { ArrowLeft, LifeBuoy, Mail, MessageSquare, Heart } from 'lucide-react';

interface SupportProps {
  onBack: () => void;
}

const Support: React.FC<SupportProps> = ({ onBack }) => {
  return (
    <div className="max-w-4xl mx-auto py-12 px-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-slate-500 hover:text-[#4b2c85] font-bold mb-8 transition-colors group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to Home
      </button>

      <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100">
        <div className="bg-[#4b2c85] p-12 text-white relative overflow-hidden text-center">
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center mb-6 backdrop-blur-sm border border-white/20">
              <LifeBuoy className="w-10 h-10 text-amber-400" />
            </div>
            <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4">Support & Feedback</h1>
            <p className="text-blue-100 opacity-90 max-w-xl mx-auto font-medium text-lg leading-relaxed">
              We're here to help! Whether you have a suggestion for a new worksheet or just want to say hi, we'd love to hear from you.
            </p>
          </div>
          {/* Decorative background shapes */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
        </div>

        <div className="p-10 md:p-16 text-center">
          <div className="max-w-2xl mx-auto space-y-10">
            <div className="space-y-6">
              <div className="flex justify-center">
                <div className="p-4 bg-blue-50 rounded-2xl">
                  <MessageSquare className="w-10 h-10 text-blue-500" />
                </div>
              </div>
              <h2 className="text-2xl font-black text-slate-800">We Welcome Your Feedback</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                We welcome your feedback and suggestions on new worksheets, new workbooks or other site improvements. Your opinions help us make JuniorMath better for students everywhere.
              </p>
            </div>

            <div className="bg-slate-50 rounded-3xl p-10 border border-slate-100 space-y-6">
              <h3 className="text-xl font-bold text-slate-800">Please Mail Us:</h3>
              <a 
                href="mailto:vkiitg@gmail.com" 
                className="inline-flex items-center gap-4 bg-white px-8 py-5 rounded-2xl border-2 border-blue-100 shadow-sm hover:border-[#4b2c85] hover:shadow-md transition-all group"
              >
                <div className="p-2 bg-[#4b2c85]/10 rounded-lg group-hover:bg-[#4b2c85] transition-colors">
                  <Mail className="w-6 h-6 text-[#4b2c85] group-hover:text-white" />
                </div>
                <span className="text-2xl font-black text-[#4b2c85]">vkiitg@gmail.com</span>
              </a>
              <p className="text-slate-500 font-medium">
                Reach out for any kind of opinions and support. We typically respond within 24-48 hours.
              </p>
            </div>

            <div className="pt-6 flex flex-col items-center gap-2">
              <div className="flex items-center gap-2 text-[#4b2c85] font-black">
                <Heart className="w-5 h-5 fill-current text-rose-500" />
                <span>Thank you for choosing JuniorMath!</span>
              </div>
              <p className="text-slate-400 text-sm italic">
                195/1 juhi lal colony kanpur up india
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Support;
