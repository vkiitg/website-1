
import React from 'react';
import { Worksheet } from '../types';
import { Printer } from 'lucide-react';

interface WorksheetDisplayProps {
  worksheet: Worksheet;
}

const WorksheetDisplay: React.FC<WorksheetDisplayProps> = ({ worksheet }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Controls - Hidden during print */}
      <div className="no-print mb-6 flex justify-between items-center bg-white p-4 rounded-xl shadow-sm">
        <div>
          <h2 className="text-lg font-bold text-slate-700">Ready to print!</h2>
          <p className="text-sm text-slate-500">Preview your personalized worksheet below.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 px-6 py-2 bg-[#4b2c85] text-white rounded-lg hover:bg-[#3a2267] transition-colors shadow-sm font-bold"
          >
            <Printer className="w-4 h-4" />
            Print / Download PDF
          </button>
        </div>
      </div>

      {/* Actual Worksheet Document */}
      <div className="bg-white p-12 rounded-lg shadow-xl min-h-[1056px] print:shadow-none print:p-8">
        <div className="border-b-4 border-[#4b2c85] pb-6 mb-8 flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-black text-slate-800 mb-2">{worksheet.title}</h1>
            <div className="flex gap-4 text-slate-600 font-medium">
              <span className="bg-blue-50 px-3 py-1 rounded text-blue-700">Grade {worksheet.grade}</span>
              <span className="bg-green-50 px-3 py-1 rounded text-green-700">{worksheet.topic}</span>
              <span className="px-3 py-1">Date: _________________</span>
            </div>
          </div>
          <div className="text-right">
             <div className="text-sm font-bold text-[#4b2c85]">JUNIORMATH WORKSHEET</div>
             <div className="text-xs text-slate-300">Generated on {worksheet.generatedAt}</div>
          </div>
        </div>

        <div className="mb-10 flex flex-col gap-1 text-slate-600">
           <div className="text-lg font-bold">Name: ________________________________________________</div>
           <div className="text-lg font-bold mt-2">Score: __________ / 10</div>
        </div>

        <div className="grid grid-cols-1 gap-y-12 mt-12">
          {worksheet.problems.map((prob, index) => (
            <div key={prob.id} className="flex items-start gap-4">
              <div className="font-bold text-2xl text-[#4b2c85] min-w-[3rem]">
                {index + 1}.
              </div>
              <div className="flex-1">
                <p className="text-2xl font-medium text-slate-800 leading-relaxed">
                  {prob.question}
                </p>
                <div className="mt-8 border-b-2 border-dotted border-slate-300 w-full max-w-md h-8"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Answer Key */}
        <div className="mt-32 pt-12 border-t border-slate-200 opacity-0 print:opacity-100 break-before-page">
          <h2 className="text-xl font-bold text-slate-400 mb-4 italic">Answer Key (For Teachers/Parents)</h2>
          <div className="grid grid-cols-2 gap-4">
            {worksheet.problems.map((prob, index) => (
              <div key={`ans-${prob.id}`} className="flex gap-2 text-sm text-slate-500">
                <span className="font-bold">{index + 1}.</span>
                <span>{prob.answer}</span>
              </div>
            ))}
          </div>
        </div>

        <footer className="mt-12 text-center text-slate-300 text-xs print:mt-auto pt-8">
          Helping child to grow in maths &bull; Powered by JuniorMath AI
        </footer>
      </div>
    </div>
  );
};

export default WorksheetDisplay;