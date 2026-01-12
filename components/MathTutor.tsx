
import React, { useState } from 'react';
import { Grade, ExplanationResponse } from '../types';
import { explainConcept } from '../services/geminiService';
import { Send, Sparkles, Loader2, X } from 'lucide-react';

interface MathTutorProps {
  grade: Grade;
}

const MathTutor: React.FC<MathTutorProps> = ({ grade }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [explanation, setExplanation] = useState<ExplanationResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const handleExplain = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    try {
      const res = await explainConcept(grade, query);
      setExplanation(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="no-print fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform z-50 flex items-center gap-2"
      >
        <Sparkles className="w-6 h-6" />
        <span className="font-bold">Math Tutor</span>
      </button>
    );
  }

  return (
    <div className="no-print fixed bottom-6 right-6 w-96 max-w-[90vw] bg-white rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col border border-blue-100">
      <div className="bg-blue-600 p-4 text-white flex justify-between items-center">
        <div className="flex items-center gap-2 font-bold">
          <Sparkles className="w-5 h-5" />
          Math Tutor (Grade {grade})
        </div>
        <button onClick={() => setIsOpen(false)} className="hover:bg-blue-700 p-1 rounded">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="p-4 flex-1 overflow-y-auto max-h-[60vh]">
        {!explanation && !loading && (
          <p className="text-slate-500 text-sm">
            Hi! I'm your Math Magic tutor. Ask me to explain any math concept like "fractions" or "carrying numbers".
          </p>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-8">
            <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
            <p className="text-slate-500 text-xs mt-2">Thinking magical thoughts...</p>
          </div>
        )}

        {explanation && !loading && (
          <div className="space-y-4">
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
              <h4 className="font-bold text-blue-800 mb-2">The Explanation</h4>
              <p className="text-slate-700 leading-relaxed text-sm">
                {explanation.explanation}
              </p>
            </div>
            <div className="bg-green-50 p-4 rounded-xl border border-green-100">
              <h4 className="font-bold text-green-800 mb-2">Example</h4>
              <p className="text-slate-700 leading-relaxed text-sm italic">
                {explanation.example}
              </p>
            </div>
            <button 
              onClick={() => { setExplanation(null); setQuery(''); }}
              className="text-xs text-blue-600 hover:underline"
            >
              Ask something else
            </button>
          </div>
        )}
      </div>

      <form onSubmit={handleExplain} className="p-4 border-t border-slate-100">
        <div className="flex gap-2">
          <input 
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Explain..."
            className="flex-1 bg-slate-100 border-none rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <button 
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </form>
    </div>
  );
};

export default MathTutor;
