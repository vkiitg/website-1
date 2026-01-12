
import React, { useState } from 'react';
import { Grade, ExplanationResponse } from '../types';
import { explainConcept } from '../services/geminiService';
// Added missing BookOpen icon to the imports
import { Send, Sparkles, Loader2, X, AlertCircle, Trash2, BookOpen } from 'lucide-react';

interface MathTutorProps {
  grade: Grade;
}

const MathTutor: React.FC<MathTutorProps> = ({ grade }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [explanation, setExplanation] = useState<ExplanationResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleExplain = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const res = await explainConcept(grade, query);
      setExplanation(res);
    } catch (err) {
      console.error(err);
      setError("The magic wand fizzled out. Please try again in a moment!");
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setExplanation(null);
    setQuery('');
    setError(null);
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="no-print fixed bottom-6 right-6 bg-[#4b2c85] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform z-50 flex items-center gap-2 group"
      >
        <Sparkles className="w-6 h-6 group-hover:animate-pulse" />
        <span className="font-bold">Math Tutor</span>
      </button>
    );
  }

  return (
    <div className="no-print fixed bottom-6 right-6 w-96 max-w-[90vw] bg-white rounded-3xl shadow-2xl z-50 overflow-hidden flex flex-col border border-blue-100 animate-in slide-in-from-bottom-4 duration-300">
      <div className="bg-[#4b2c85] p-5 text-white flex justify-between items-center">
        <div className="flex items-center gap-2 font-bold">
          <Sparkles className="w-5 h-5 text-amber-400" />
          Math Tutor (Grade {grade})
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={clearChat}
            className="hover:bg-white/10 p-1.5 rounded-lg transition-colors"
            title="Clear Chat"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-1.5 rounded-lg transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="p-5 flex-1 overflow-y-auto max-h-[60vh] space-y-4 min-h-[200px]">
        {!explanation && !loading && !error && (
          <div className="text-center py-10 px-4">
             <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-[#4b2c85]" />
             </div>
             <p className="text-slate-800 font-bold mb-2">Hello there!</p>
             <p className="text-slate-500 text-sm leading-relaxed">
               I'm your Math Magic tutor. Ask me to explain any math concept like "fractions" or "carrying numbers".
             </p>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-12">
            <Loader2 className="w-10 h-10 text-[#4b2c85] animate-spin mb-4" />
            <p className="text-slate-500 text-sm font-medium animate-pulse">Thinking magical thoughts...</p>
          </div>
        )}

        {error && !loading && (
          <div className="bg-rose-50 border border-rose-100 p-4 rounded-2xl flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-rose-500 mt-0.5" />
            <p className="text-sm text-rose-700 font-medium">{error}</p>
          </div>
        )}

        {explanation && !loading && !error && (
          <div className="space-y-4 animate-in fade-in duration-500">
            <div className="bg-blue-50/50 p-5 rounded-2xl border border-blue-100">
              <h4 className="font-bold text-blue-800 mb-2 flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                Explanation
              </h4>
              <p className="text-slate-700 leading-relaxed text-sm font-medium">
                {explanation.explanation}
              </p>
            </div>
            <div className="bg-amber-50/50 p-5 rounded-2xl border border-amber-100">
              <h4 className="font-bold text-amber-800 mb-2 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Example
              </h4>
              <p className="text-slate-700 leading-relaxed text-sm italic font-medium">
                {explanation.example}
              </p>
            </div>
            <button 
              onClick={clearChat}
              className="w-full py-2 text-xs font-bold text-[#4b2c85] hover:bg-[#4b2c85]/5 rounded-xl transition-all"
            >
              Ask something else
            </button>
          </div>
        )}
      </div>

      <form onSubmit={handleExplain} className="p-4 bg-slate-50/50 border-t border-slate-100">
        <div className="flex gap-2">
          <input 
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Explain 'fractions'..."
            className="flex-1 bg-white border-2 border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:border-[#4b2c85] outline-none transition-all"
            disabled={loading}
          />
          <button 
            type="submit"
            disabled={loading || !query.trim()}
            className="bg-[#4b2c85] text-white p-2.5 rounded-xl hover:bg-[#3a2267] disabled:opacity-30 transition-all shadow-md active:scale-95"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </form>
    </div>
  );
};

export default MathTutor;
