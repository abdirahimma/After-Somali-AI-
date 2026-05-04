import { Star } from "lucide-react";

export function Header() {
  return (
    <header 
      className="bg-dark-bg/80 border-b border-white/5 py-4 px-6 fixed top-0 w-full z-10 backdrop-blur-md" 
      id="app-header"
    >
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-brand-blue rounded-full flex items-center justify-center shadow-lg shadow-brand-blue/20" id="logo-container">
            <span className="text-white font-bold text-xl">S</span>
          </div>
          <div>
            <h1 className="text-xl font-serif italic text-white tracking-tight" id="app-title">
              Af-Soomaali <span className="text-brand-blue">AI</span>
            </h1>
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em]">
              Wehelkaaga Luqadda & Dhaqanka
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-4 text-xs font-medium text-gray-400">
                <button className="hover:text-white transition-colors">Yoolkayaga</button>
                <button className="hover:text-white transition-colors">Dhaqanka</button>
            </div>
            <div className="flex items-center gap-3 border-l border-white/10 pl-6">
                <div className="flex flex-col items-end">
                    <span className="text-xs font-bold text-brand-blue flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-brand-blue rounded-full animate-pulse"></span>
                        Hadda Online
                    </span>
                </div>
            </div>
        </div>
      </div>
    </header>
  );
}
