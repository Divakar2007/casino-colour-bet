import React from 'react';
import { Result } from '../types';

interface HistoryLogProps {
  history: Result[];
}

const HistoryLog: React.FC<HistoryLogProps> = ({ history }) => {
    const getDotColor = (color: 'Red' | 'Green' | 'Violet') => {
        switch (color) {
            case 'Red': return 'bg-red-500';
            case 'Green': return 'bg-green-500';
            case 'Violet': return 'bg-violet-500';
        }
    };

    return (
        <footer className="w-full">
            <h2 className="text-lg font-semibold text-zinc-400 mb-2 text-center">History</h2>
            <div className="flex flex-wrap justify-center gap-2 p-4 bg-zinc-800/50 rounded-lg border border-zinc-700 min-h-[64px] items-center">
                {history.length === 0 && <p className="text-zinc-500">No results yet.</p>}
                {history.map((result, index) => (
                    <div 
                        key={index} 
                        className="relative group flex items-center justify-center w-10 h-10 rounded-full font-bold text-lg animate-[pop-in_0.3s]"
                        style={{ animationDelay: `${index * 25}ms`}}
                    >
                         <div className={`absolute inset-0 rounded-full ${getDotColor(result.color)}`}></div>
                         <span className="relative text-white font-extrabold" style={{ textShadow: '0 0 5px rgba(0,0,0,0.5)' }}>{result.number}</span>
                         <div className="absolute bottom-full mb-2 w-max px-2 py-1 bg-zinc-900 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                            {result.color}, {result.size}
                         </div>
                    </div>
                ))}
            </div>
        </footer>
    );
};

export default HistoryLog;