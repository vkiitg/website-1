
import React, { useState, useEffect } from 'react';
import { Grade, MathTopic, AdminWorksheet } from '../types';
import { GRADE_TOPICS } from '../constants';
import { ChevronRight, FileText, ExternalLink, Download, FileType, Search } from 'lucide-react';

interface TopicDetailProps {
  grade: Grade;
  topic: MathTopic;
  onSelectGrade: (grade: Grade) => void;
  onSelectTopic: (topic: MathTopic) => void;
  onGenerateWorksheet: (variant: number) => void;
  onBack: () => void;
}

const TopicDetail: React.FC<TopicDetailProps> = ({ 
  grade, 
  topic, 
  onSelectGrade,
  onSelectTopic, 
  onGenerateWorksheet,
  onBack 
}) => {
  const [activeTab, setActiveTab] = useState<'uploaded' | 'ai'>('uploaded');
  const [availablePDFs, setAvailablePDFs] = useState<AdminWorksheet[]>([]);
  const grades: Grade[] = [1, 2, 3, 4, 5, 6];
  const currentTopics = GRADE_TOPICS[grade];

  useEffect(() => {
    const saved = localStorage.getItem('mathmagic_uploaded_worksheets');
    if (saved) {
      try {
        const all: AdminWorksheet[] = JSON.parse(saved);
        // Filter for this specific grade and topic
        const filtered = all.filter(w => Number(w.grade) === Number(grade) && w.topicId === topic.id);
        setAvailablePDFs(filtered);
      } catch (e) {
        console.error("Failed to load worksheets", e);
        setAvailablePDFs([]);
      }
    } else {
      setAvailablePDFs([]);
    }
  }, [grade, topic.id]);

  const handleDownload = (pdf: AdminWorksheet) => {
    const link = document.createElement('a');
    link.href = pdf.dataUrl;
    link.download = pdf.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filter for similar topics in the same grade
  const similarTopics = currentTopics
    .filter(t => t.id !== topic.id)
    .slice(0, 3);

  return (
    <div className="flex flex-col lg:flex-row gap-8 animate-in fade-in duration-500">
      {/* Sidebar - Left */}
      <aside className="w-full lg:w-72 flex-shrink-0 no-print">
        <div className="bg-[#00778b] text-white p-4 rounded-t-xl font-bold text-lg">
          Math Worksheets
        </div>
        <div className="bg-[#e2edf1] border-x border-b border-slate-200 rounded-b-xl overflow-hidden shadow-sm flex flex-col">
          {grades.map((g) => (
            <div key={`grade-group-${g}`} className="flex flex-col">
              <button
                onClick={() => onSelectGrade(g)}
                className={`py-3 px-4 border-b border-slate-300 text-left font-bold transition-colors ${
                  grade === g ? 'bg-[#00778b]/10 text-[#00778b]' : 'text-slate-600 hover:bg-white/50'
                }`}
              >
                Grade {g}
              </button>
              
              {grade === g && (
                <div className="bg-white/40 max-h-[400px] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-300">
                  {currentTopics.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => onSelectTopic(t)}
                      className={`text-left w-full pl-8 pr-4 py-2.5 text-sm transition-colors border-b border-slate-100 last:border-0 hover:bg-white/80 ${
                        t.id === topic.id ? 'font-black text-[#00778b] border-l-4 border-l-[#00778b]' : 'text-slate-500'
                      }`}
                    >
                      {t.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 bg-white p-6 lg:p-10 rounded-2xl shadow-sm border border-slate-100">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-sm text-blue-600 mb-6 font-medium">
          <button onClick={onBack} className="hover:underline">Home</button>
          <ChevronRight className="w-3 h-3 text-slate-400" />
          <span>Math</span>
          <ChevronRight className="w-3 h-3 text-slate-400" />
          <span>Grade {grade}</span>
          <ChevronRight className="w-3 h-3 text-slate-400" />
          <span className="text-slate-400">{topic.name}</span>
        </nav>

        {/* Tab Toggle */}
        <div className="flex p-1 bg-slate-100 rounded-xl mb-8 w-fit">
          <button
            onClick={() => setActiveTab('uploaded')}
            className={`px-6 py-2.5 rounded-lg font-bold text-sm transition-all flex items-center gap-2 ${
              activeTab === 'uploaded' 
              ? 'bg-white text-[#00778b] shadow-sm' 
              : 'text-slate-500 hover:text-[#00778b]'
            }`}
          >
            <Download className="w-4 h-4" />
            Uploaded PDF Worksheets
          </button>
          <button
            onClick={() => setActiveTab('ai')}
            className={`px-6 py-2.5 rounded-lg font-bold text-sm transition-all flex items-center gap-2 ${
              activeTab === 'ai' 
              ? 'bg-white text-[#00778b] shadow-sm' 
              : 'text-slate-500 hover:text-[#00778b]'
            }`}
          >
            <FileType className="w-4 h-4" />
            AI Generated Worksheets
          </button>
        </div>

        {/* Content View */}
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
          <h1 className={`text-3xl lg:text-4xl font-black mb-6 leading-tight ${activeTab === 'uploaded' ? 'text-[#004e6d]' : 'text-[#5a8d2e]'}`}>
            {topic.name}
          </h1>

          <h2 className="text-2xl font-bold text-[#004e6d] mb-4">
            {activeTab === 'uploaded' ? 'Verified Math Worksheets' : 'AI-Powered Live Worksheets'}
          </h2>

          <p className="text-lg text-slate-700 mb-10 leading-relaxed">
            {activeTab === 'uploaded' 
              ? `Hand-picked PDF worksheets for Grade ${grade} ${topic.name.toLowerCase()}. Available via the classroom repository.`
              : 'Generate unique, personalized problems in real-time with our MathMagic engine.'
            }
          </p>

          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Preview Box */}
            <div className={`w-full md:w-3/4 border-4 p-2 rounded-lg relative group ${activeTab === 'uploaded' ? 'border-[#004e6d]' : 'border-[#00778b]'}`}>
              <div className="bg-white p-4 h-[500px] border border-slate-100 overflow-hidden relative shadow-inner">
                 <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    {activeTab === 'uploaded' && availablePDFs.length > 0 && availablePDFs[0].previewUrl ? (
                      <div className="w-full h-full p-4 flex items-center justify-center">
                        <img 
                          src={availablePDFs[0].previewUrl} 
                          alt="Worksheet Preview" 
                          className="w-full h-full object-contain"
                        />
                      </div>
                    ) : (
                      <div className="space-y-6 px-10 opacity-10 w-full">
                        {[...Array(10)].map((_, i) => (
                          <div key={i} className="flex gap-8 items-center border-b border-slate-200 pb-4">
                            <div className="flex-1 h-5 bg-slate-200 rounded"></div>
                            <div className="flex-1 h-5 bg-slate-200 rounded"></div>
                          </div>
                        ))}
                      </div>
                    )}
                 </div>

                 {/* Overlay with CTA */}
                 <div className={`absolute inset-0 flex items-center justify-center transition-all ${activeTab === 'ai' ? 'bg-white/10 group-hover:bg-transparent' : ''}`}>
                   {activeTab === 'uploaded' ? (
                     availablePDFs.length === 0 && (
                       <div className="bg-white/80 p-8 rounded-3xl text-center shadow-xl border border-slate-200 backdrop-blur-sm relative z-20">
                          <Search className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                          <p className="text-slate-500 font-bold mb-2">No PDFs uploaded for this topic yet.</p>
                          <p className="text-xs text-slate-400">Please try the AI Generated version or visit Admin to add resources.</p>
                       </div>
                     )
                   ) : (
                     <button 
                      onClick={() => onGenerateWorksheet(1)}
                      className="bg-[#5a8d2e] text-white px-8 py-5 rounded-2xl font-black text-xl shadow-2xl hover:scale-105 active:scale-95 transition-all transform-gpu flex items-center gap-3 relative z-20"
                     >
                       <FileText className="w-8 h-8" />
                       Generate Live Worksheet
                     </button>
                   )}
                 </div>
              </div>
              <div className="mt-4 flex justify-between text-[10px] text-slate-400 font-bold px-2 uppercase tracking-widest">
                <span>Grade {grade} Mathematics</span>
                <span>© {new Date().getFullYear()} MathMagic Education</span>
              </div>
            </div>

            {/* Right Buttons Sidebar */}
            <div className="w-full md:w-1/4 flex flex-col gap-3">
               {activeTab === 'uploaded' ? (
                 <>
                  {availablePDFs.length > 0 ? (
                    availablePDFs.slice(0, 6).map((pdf, idx) => (
                      <button 
                        key={pdf.id}
                        onClick={() => handleDownload(pdf)}
                        className="w-full bg-[#00778b] hover:bg-[#005e6e] py-3 px-4 rounded-lg font-bold text-center transition-all shadow-sm active:scale-95 text-white truncate text-sm"
                        title={pdf.title}
                      >
                        {pdf.title}
                      </button>
                    ))
                  ) : (
                    <div className="p-4 bg-slate-50 rounded-lg text-center text-xs text-slate-400 border border-dashed border-slate-200">
                      Check AI Tab
                    </div>
                  )}
                 </>
               ) : (
                 [1, 2, 3, 4, 5, 6].map((v) => (
                   <button 
                    key={v}
                    onClick={() => onGenerateWorksheet(v)}
                    className="w-full bg-[#82ab3c] hover:bg-[#6c8f32] text-white py-3 px-4 rounded-lg font-bold text-center transition-all shadow-sm active:scale-95 text-sm"
                   >
                     Version #{v}
                   </button>
                 ))
               )}
               
               <button 
                onClick={() => onGenerateWorksheet(Math.floor(Math.random() * 10) + 10)}
                className="w-full bg-[#6a549d] hover:bg-[#584683] text-white py-3 px-4 rounded-lg font-bold text-center transition-colors shadow-sm text-sm"
               >
                 Fresh Questions
               </button>

               {similarTopics.length > 0 && (
                 <div className="mt-8 p-4 bg-slate-50 rounded-xl border border-slate-100">
                   <h4 className="font-black text-slate-800 mb-4 text-[10px] uppercase tracking-wider">SIMILAR TOPICS:</h4>
                   <ul className="space-y-3 text-[#004e6d] font-bold text-xs">
                     {similarTopics.map(st => (
                       <li key={st.id}>
                         <button 
                           onClick={() => onSelectTopic(st)}
                           className="w-full hover:text-blue-600 flex items-center justify-between underline decoration-1 underline-offset-4 text-left"
                         >
                           {st.name} <ExternalLink className="w-3 h-3 ml-1 flex-shrink-0"/>
                         </button>
                       </li>
                     ))}
                   </ul>
                 </div>
               )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopicDetail;
