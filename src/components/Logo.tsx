import { BookOpen, Code2, Sparkles } from 'lucide-react';

export default function Logo({ className = "", showTagline = false }: { className?: string, showTagline?: boolean }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="relative">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200 overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-0 w-full h-full border-[1px] border-white rounded-full scale-150 animate-[spin_10s_linear_infinite]" />
            <div className="absolute top-0 left-0 w-full h-full border-[1px] border-white rounded-full scale-125 animate-[spin_15s_linear_infinite_reverse]" />
          </div>
          <div className="relative flex items-center justify-center">
            <BookOpen className="text-white w-7 h-7 absolute" />
            <div className="bg-blue-600 px-1 py-0.5 rounded-sm z-10 flex items-center gap-0.5">
              <Code2 className="text-white w-3 h-3" />
            </div>
          </div>
        </div>
        <Sparkles className="absolute -top-1 -right-1 text-amber-400 w-4 h-4 animate-pulse" />
      </div>
      <div className="flex flex-col">
        <span className="text-2xl font-display font-black tracking-tighter text-blue-900 leading-none">
          KMARES
        </span>
        {showTagline && (
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-600 mt-1">
            Code • Learn • Create
          </span>
        )}
      </div>
    </div>
  );
}
