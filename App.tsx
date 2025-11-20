import React, { useState } from 'react';
import { INITIAL_GRAPH_DATA } from './constants';
import { GraphNode, AppView, NodeType } from './types';
import ForceGraph from './components/ForceGraph';
import ChatPanel from './components/ChatPanel';
import Timeline from './components/Timeline';
import ThreeFreedoms from './components/ThreeFreedoms';
import { Network, History, Crown, Info, ArrowRight, BookOpen } from 'lucide-react';
import { generateNodeInsights } from './services/geminiService';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<AppView>(AppView.GRAPH);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null);
  const [nodeInsight, setNodeInsight] = useState<string | null>(null);
  const [isLoadingInsight, setIsLoadingInsight] = useState(false);

  const handleNodeClick = async (node: GraphNode) => {
    setSelectedNode(node);
    setNodeInsight(null);
    setIsLoadingInsight(true);
    
    // Fetch insight from Gemini
    const insight = await generateNodeInsights(node);
    setNodeInsight(insight);
    setIsLoadingInsight(false);
  };

  const closeNodeDetail = () => {
    setSelectedNode(null);
    setNodeInsight(null);
  };

  return (
    <div className="min-h-screen bg-earth-50 text-earth-900 flex flex-col">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-earth-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <BookOpen className="h-8 w-8 text-earth-600 mr-3" />
              <span className="font-serif font-bold text-xl tracking-tight text-earth-900 hidden md:block">
                The Dawn of Everything
              </span>
              <span className="font-serif font-bold text-xl tracking-tight text-earth-900 md:hidden">
                Dawn
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setActiveView(AppView.GRAPH)}
                className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeView === AppView.GRAPH 
                    ? 'bg-earth-100 text-earth-900' 
                    : 'text-earth-600 hover:bg-earth-50'
                }`}
              >
                <Network size={18} className="mr-2" />
                <span className="hidden sm:inline">Web of Concepts</span>
              </button>
              <button
                onClick={() => setActiveView(AppView.TIMELINE)}
                className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeView === AppView.TIMELINE 
                    ? 'bg-earth-100 text-earth-900' 
                    : 'text-earth-600 hover:bg-earth-50'
                }`}
              >
                <History size={18} className="mr-2" />
                <span className="hidden sm:inline">Timeline</span>
              </button>
              <button
                onClick={() => setActiveView(AppView.FREEDOMS)}
                className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeView === AppView.FREEDOMS 
                    ? 'bg-earth-100 text-earth-900' 
                    : 'text-earth-600 hover:bg-earth-50'
                }`}
              >
                <Crown size={18} className="mr-2" />
                <span className="hidden sm:inline">The Freedoms</span>
              </button>
            </div>
            <div className="flex items-center ml-4 border-l border-earth-200 pl-4">
              <button
                onClick={() => setIsChatOpen(!isChatOpen)}
                className="flex items-center px-4 py-2 rounded-full bg-earth-800 text-earth-50 hover:bg-earth-900 transition-all shadow-md text-sm font-medium"
              >
                Ask AI
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-hidden">
        
        {activeView === AppView.GRAPH && (
          <div className="absolute inset-0 p-4 overflow-hidden">
             <div className="h-full w-full relative">
                <ForceGraph data={INITIAL_GRAPH_DATA} onNodeClick={handleNodeClick} />
                
                {/* Overlay Helper */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-4 rounded-lg shadow-md border border-earth-200 max-w-xs pointer-events-none">
                  <h3 className="font-bold text-earth-900 mb-2 text-sm flex items-center gap-2">
                    <Info size={16}/> Exploration Guide
                  </h3>
                  <p className="text-xs text-earth-600 leading-relaxed">
                    This network visualizes the connections between archaeological sites, political concepts, and historical figures discussed in the book. Click a node to generate an AI analysis.
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-2 text-[10px]">
                    <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-earth-500"></div> Theme</div>
                    <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-earth-800"></div> Concept</div>
                    <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[rgb(75,106,88)]"></div> Site</div>
                    <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[rgb(152,106,67)]"></div> Person</div>
                  </div>
                </div>
             </div>
          </div>
        )}

        {activeView === AppView.TIMELINE && (
          <div className="h-full overflow-y-auto bg-earth-50">
            <Timeline />
          </div>
        )}

        {activeView === AppView.FREEDOMS && (
          <div className="h-full overflow-y-auto bg-earth-50 flex items-center justify-center">
            <ThreeFreedoms />
          </div>
        )}

        {/* Node Detail Modal / Panel */}
        {selectedNode && (
          <div className="absolute inset-y-0 left-0 w-full md:w-[480px] bg-white shadow-2xl z-40 flex flex-col border-r border-earth-200 animate-slide-in-left">
            <div className="h-48 bg-earth-800 relative flex items-end p-6">
               <button 
                onClick={closeNodeDetail} 
                className="absolute top-4 right-4 text-white/70 hover:text-white p-2 bg-black/20 rounded-full transition-all"
               >
                 <ArrowRight className="rotate-180" size={20}/>
               </button>
               <div>
                 <div className="text-xs font-bold text-earth-300 uppercase tracking-widest mb-1">{selectedNode.type}</div>
                 <h2 className="text-3xl font-serif font-bold text-white leading-tight">{selectedNode.label}</h2>
               </div>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              <p className="text-lg text-earth-700 mb-6 font-medium border-b border-earth-100 pb-6">
                {selectedNode.description}
              </p>
              
              <div className="prose prose-earth">
                <h3 className="text-sm font-bold text-earth-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                  AI Analysis {isLoadingInsight && <span className="animate-pulse">...</span>}
                </h3>
                
                {isLoadingInsight ? (
                   <div className="space-y-3">
                      <div className="h-4 bg-earth-100 rounded w-3/4 animate-pulse"></div>
                      <div className="h-4 bg-earth-100 rounded w-full animate-pulse"></div>
                      <div className="h-4 bg-earth-100 rounded w-5/6 animate-pulse"></div>
                   </div>
                ) : (
                  <div className="markdown-body text-sm leading-relaxed text-earth-800">
                    {nodeInsight ? (
                      nodeInsight.split('\n').map((line, i) => <p key={i} className="mb-2">{line}</p>)
                    ) : (
                      <p className="text-earth-400 italic">No analysis available.</p>
                    )}
                  </div>
                )}
              </div>

              <button 
                onClick={() => {
                  setIsChatOpen(true);
                  // In a real app we might pre-fill the chat
                }}
                className="mt-8 w-full py-3 border border-earth-300 text-earth-700 font-medium rounded-lg hover:bg-earth-50 transition-colors flex items-center justify-center gap-2"
              >
                Ask follow-up in Chat
              </button>
            </div>
          </div>
        )}

      </main>

      {/* Chat Panel */}
      <ChatPanel isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
};

export default App;
