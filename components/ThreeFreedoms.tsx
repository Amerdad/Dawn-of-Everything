import React, { useState } from 'react';
import { Move, AlertCircle, Users, Check } from 'lucide-react';

const ThreeFreedoms: React.FC = () => {
  const [activeFreedom, setActiveFreedom] = useState<number | null>(null);

  const freedoms = [
    {
      id: 1,
      title: "The Freedom to Move",
      subtitle: "To leave one's community knowing one will be welcomed elsewhere.",
      icon: <Move size={40} />,
      detail: "In early human societies, the ability to travel vast distances was underpinned by a clan system. You could travel a thousand miles and find someone of your 'Bear' or 'Wolf' clan who was obligated to host you. This freedom prevents leaders from trapping subjects; if a leader becomes tyrannical, people simply leave."
    },
    {
      id: 2,
      title: "The Freedom to Disobey",
      subtitle: "To ignore commands without fear of violent consequence.",
      icon: <AlertCircle size={40} />,
      detail: "Many early societies had 'chiefs', but they often lacked the power to compel. They were peacemakers or war leaders whose authority was situational and temporary. The idea that a leader could issue an order and enforce it with violence is a relatively recent and specific development (Sovereignty)."
    },
    {
      id: 3,
      title: "The Freedom to Create",
      subtitle: "To create new social realities, or shift back and forth between them.",
      icon: <Users size={40} />,
      detail: "Perhaps the most important freedom: the ability to consciously reshape society. 'Seasonality' shows us that early humans often lived in two different social structures depending on the time of year (e.g., authoritarian during the hunt, egalitarian during the harvest). This implies a political self-consciousness that we have largely lost."
    }
  ];

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-serif font-bold text-earth-900 mb-4">The Three Primordial Freedoms</h2>
        <p className="text-earth-700 max-w-2xl mx-auto">
          Graeber and Wengrow argue that for most of human history, these three freedoms were assumed. 
          The question is not "what is the origin of inequality?", but "how did we get stuck?" by losing these freedoms.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {freedoms.map((f) => (
          <div 
            key={f.id}
            onClick={() => setActiveFreedom(activeFreedom === f.id ? null : f.id)}
            className={`cursor-pointer rounded-xl p-6 transition-all duration-300 border-2 ${
              activeFreedom === f.id 
                ? 'bg-white border-earth-500 shadow-lg scale-105' 
                : 'bg-earth-50 border-transparent hover:bg-white hover:border-earth-200 hover:shadow-md'
            }`}
          >
            <div className={`flex justify-center mb-6 ${activeFreedom === f.id ? 'text-earth-600' : 'text-earth-400'}`}>
              {f.icon}
            </div>
            <h3 className="text-xl font-bold text-center text-earth-900 mb-3">{f.title}</h3>
            <p className="text-center text-sm text-earth-600 italic mb-4">{f.subtitle}</p>
            
            <div className={`overflow-hidden transition-all duration-500 ${activeFreedom === f.id ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'}`}>
              <div className="pt-4 border-t border-earth-100 text-sm text-earth-800 leading-relaxed">
                {f.detail}
              </div>
            </div>
            
            <div className="flex justify-center mt-4">
               <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${activeFreedom === f.id ? 'bg-earth-600 text-white' : 'bg-earth-200 text-earth-400'}`}>
                 <Check size={16} />
               </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-16 bg-earth-900 text-earth-100 rounded-2xl p-8 md:p-12 relative overflow-hidden">
        <div className="relative z-10">
            <h3 className="text-2xl font-serif font-bold mb-4">The Trap</h3>
            <p className="text-lg leading-relaxed text-earth-200 max-w-3xl">
                The book suggests that the modern State is a convergence where these freedoms were lost. 
                Violence (loss of freedom to disobey) fused with Bureaucracy (loss of freedom to move/hide) 
                and Charismatic Politics (replacing the freedom to create with the spectacle of leaders).
            </p>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-earth-800 rounded-full mix-blend-multiply filter blur-3xl opacity-50 transform translate-x-1/3 -translate-y-1/3"></div>
      </div>
    </div>
  );
};

export default ThreeFreedoms;
