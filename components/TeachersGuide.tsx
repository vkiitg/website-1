
import React from 'react';
import { ArrowLeft, BookOpen, Brain, Clock, Zap, Target, Layers, HelpCircle } from 'lucide-react';

interface TeachersGuideProps {
  onBack: () => void;
}

const TeachersGuide: React.FC<TeachersGuideProps> = ({ onBack }) => {
  return (
    <div className="max-w-4xl mx-auto py-12 px-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-slate-500 hover:text-[#4b2c85] font-bold mb-8 transition-colors group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to Home
      </button>

      <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100">
        <div className="bg-[#4b2c85] p-12 text-white text-center relative overflow-hidden">
          <div className="relative z-10">
            <h1 className="text-4xl md:text-5xl font-black mb-4">Teacher's Guide 2026</h1>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto opacity-90 leading-relaxed font-medium">
              Transforming math worksheets into strategic tools for cognitive growth and problem-solving confidence.
            </p>
          </div>
          {/* Decorative background shapes */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
        </div>

        <div className="p-10 md:p-16 space-y-12">
          <section className="prose prose-slate max-w-none">
            <p className="text-xl text-slate-600 leading-relaxed italic border-l-4 border-blue-500 pl-6 mb-12">
              "In 2026, math worksheets are viewed not just as repetitive drills, but as strategic tools to foster cognitive development, independent learning, and problem-solving confidence."
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-12">
              <StrategyItem 
                icon={<BookOpen className="w-6 h-6 text-blue-500" />}
                title="Introduce After Understanding"
                content="Use worksheets only after the child has gained verbal fluency and a conceptual grasp of the topic. They are best suited for building fluency and mastery of already-learned concepts rather than teaching new content from scratch."
              />
              <StrategyItem 
                icon={<Brain className="w-6 h-6 text-purple-500" />}
                title="Encourage 'Thinking Aloud'"
                content="Ask your child to explain their reasoning while they work. This helps them recognize patterns, identify their own mistakes, and approach problems strategically."
              />
              <StrategyItem 
                icon={<Layers className="w-6 h-6 text-amber-500" />}
                title="Mix Problem Types (Interleaving)"
                content="Instead of a sheet with 50 identical problems, use worksheets that mix different topics (e.g., addition, fractions, and geometry). This 'interleaved practice' improves their ability to switch between strategies and strengthens long-term memory."
              />
              <StrategyItem 
                icon={<Clock className="w-6 h-6 text-emerald-500" />}
                title="Limit Session Length"
                content="To avoid burnout, keep worksheet sessions short—typically 15–20 minutes a few times a week for younger children. Covering lower questions can help focus and avoid feeling overwhelmed."
              />
              <StrategyItem 
                icon={<Target className="w-6 h-6 text-rose-500" />}
                title="Integrate with Real-World Contexts"
                content="Choose worksheets that use word problems relevant to daily life, such as budgeting, cooking, or shopping. This helps children visualize math as a practical tool rather than an abstract chore."
              />
              <StrategyItem 
                icon={<Zap className="w-6 h-6 text-cyan-500" />}
                title="Supplement with Manipulatives"
                content="If a child gets stuck, bridge the gap between abstract symbols and concrete reality by using physical objects like LEGOs, blocks, or coins alongside the worksheet."
              />
              <StrategyItem 
                icon={<HelpCircle className="w-6 h-6 text-indigo-500" />}
                title="Focus on the Process"
                content="Praise effort and logical steps rather than just the final correct answer. Encouraging 'error analysis' builds resilience and a deeper understanding."
              />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

const StrategyItem: React.FC<{ icon: React.ReactNode; title: string; content: string }> = ({ icon, title, content }) => (
  <div className="space-y-4">
    <div className="flex items-center gap-3">
      <div className="p-2 bg-slate-50 rounded-lg">{icon}</div>
      <h3 className="text-xl font-bold text-slate-800">{title}</h3>
    </div>
    <p className="text-slate-600 leading-relaxed font-medium">{content}</p>
  </div>
);

export default TeachersGuide;
