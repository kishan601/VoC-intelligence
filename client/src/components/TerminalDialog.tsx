import { X, Terminal } from "lucide-react";
import { useEffect, useRef } from "react";

interface TerminalDialogProps {
  isOpen: boolean;
  onClose: () => void;
  output: string;
  isRunning: boolean;
}

export function TerminalDialog({ isOpen, onClose, output, isRunning }: TerminalDialogProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [output]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/20 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-3xl bg-gray-950 rounded-2xl shadow-2xl border border-gray-800 overflow-hidden flex flex-col"
        style={{ maxHeight: '80vh' }}
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-gray-900 border-b border-gray-800">
          <div className="flex items-center gap-2 text-gray-400">
            <Terminal className="w-4 h-4" />
            <span className="text-sm font-mono tracking-tight">agent-execution.log</span>
            {isRunning && (
              <span className="flex items-center gap-1 ml-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-xs text-green-500">Running...</span>
              </span>
            )}
          </div>
          <button 
            onClick={onClose}
            disabled={isRunning}
            className="p-1 text-gray-500 hover:text-white hover:bg-gray-800 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        {/* Terminal Body */}
        <div className="flex-1 p-4 overflow-y-auto font-mono text-sm leading-relaxed text-gray-300 bg-gray-950">
          <pre className="whitespace-pre-wrap break-words font-mono" style={{ fontFamily: 'var(--font-mono)' }}>
            {output || "Waiting for agent output..."}
            {isRunning && (
              <span className="inline-block w-2 h-4 ml-1 align-middle bg-gray-400 animate-pulse"></span>
            )}
          </pre>
          <div ref={bottomRef} />
        </div>
      </div>
    </div>
  );
}
